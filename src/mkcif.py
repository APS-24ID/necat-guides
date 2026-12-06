# Reads the atoms of an mmCIF file. Used by the scripts that make the data files for the guides, including for entries
# that the Protein Data Bank no longer offers in the older PDB format.
# Returns: for each protein chain (by its author name), the alpha carbons in order with their residue numbers and the
# secondary structure from the entry's helix and sheet records; for each nucleic acid chain, one point per unit; and
# the heavy atoms of each ligand that is not water.
import collections
def rows(txt,cat,fields):
    """every row of one looped category, as a dict of the fields asked for"""
    out=[];L=txt.split('\n');i=0
    while i<len(L):
        if L[i].strip()=='loop_':
            j=i+1;cols=[]
            while j<len(L) and L[j].lstrip().startswith('_'):cols.append(L[j].strip());j+=1
            if cols and cols[0].startswith(cat+'.'):
                idx={c.split('.',1)[1]:k for k,c in enumerate(cols)}
                if all(f in idx for f in fields):
                    while j<len(L) and L[j].strip() and not L[j].lstrip().startswith(('_','#','loop_','data_')):
                        v=split_row(L[j])
                        if len(v)==len(cols):out.append({f:v[idx[f]] for f in fields})
                        j+=1
                    return out
            i=j
        else:i+=1
    return out
def split_row(line):
    """split one row, keeping quoted values whole"""
    out=[];cur='';q=None
    for ch in line.strip():
        if q:
            if ch==q:q=None
            else:cur+=ch
        elif ch in "'\"":q=ch
        elif ch.isspace():
            if cur!='':out.append(cur);cur=''
        else:cur+=ch
    if cur!='':out.append(cur)
    return out
def bonds(txt,comp):
    """the bonds of one chemical component, as the entry gives them: pairs of atom names and the order"""
    B=rows(txt,'_chem_comp_bond',['comp_id','atom_id_1','atom_id_2','value_order'])
    return [(r['atom_id_1'],r['atom_id_2'],r['value_order']) for r in B if r['comp_id']==comp]
def changes(txt):
    """the places where the crystallized protein differs from the natural sequence, as the entry records them"""
    D=rows(txt,'_struct_ref_seq_dif',['pdbx_auth_seq_num','mon_id','db_mon_id','details'])
    out=[]
    for r in D:
        try:n=int(r['pdbx_auth_seq_num'])
        except ValueError:continue
        out.append((n,r.get('db_mon_id','?'),r.get('mon_id','?'),r.get('details','')))
    return out

def read(path,clean=False):
    """clean=True: keep only the first of any alternative positions, count a residue with an insertion code as its own
    residue, and take a modified amino acid that sits in the chain (a HETATM with a sequence number) as part of the chain.
    The default leaves the reading as it was, so that data files already made from it come out the same."""
    t=open(path).read()
    flds=['group_PDB','label_atom_id','label_comp_id','auth_asym_id','auth_seq_id','Cartn_x','Cartn_y','Cartn_z','type_symbol']
    if clean:flds+=['label_alt_id','pdbx_PDB_ins_code','label_seq_id']
    at=rows(t,'_atom_site',flds)
    if clean:
        at=[r for r in at if r['label_alt_id'] in ('.','?','A')]
        for r in at:
            if r['group_PDB']=='HETATM' and r['label_seq_id'] not in ('.','?') and r['label_atom_id']=='CA':r['group_PDB']='ATOM'
    hel=rows(t,'_struct_conf',['beg_auth_asym_id','beg_auth_seq_id','end_auth_seq_id','conf_type_id']) or \
        rows(t,'_struct_conf',['beg_label_asym_id','beg_label_seq_id','end_label_seq_id','conf_type_id'])
    sh=rows(t,'_struct_sheet_range',['beg_auth_asym_id','beg_auth_seq_id','end_auth_seq_id']) or []
    ca=collections.defaultdict(list);lig=collections.defaultdict(list);na=collections.defaultdict(list);resn=collections.defaultdict(list)
    for r in at:
        xyz=[float(r['Cartn_x']),float(r['Cartn_y']),float(r['Cartn_z'])]
        if r['group_PDB']=='ATOM' and r['label_atom_id']=='CA' and r['label_comp_id'] not in ('DA','DC','DG','DT','A','C','G','U'):
            try:n=int(r['auth_seq_id'])
            except ValueError:continue
            ca[r['auth_asym_id']].append((n,xyz))
            if clean:resn[r['auth_asym_id']].append((n,r['pdbx_PDB_ins_code'],r['label_comp_id']))
        elif r['group_PDB']=='ATOM' and r['label_atom_id'] in ("P","C1'") and r['label_comp_id'] in ('DA','DC','DG','DT','A','C','G','U'):
            try:n=int(r['auth_seq_id'])
            except ValueError:continue
            na[r['auth_asym_id']].append((n,r['label_atom_id'],xyz))
        elif r['group_PDB']=='HETATM' and r['label_comp_id'] not in ('HOH','DOD') and r['type_symbol'].upper()!='H' and not (clean and r.get('label_seq_id','.') not in ('.','?')):
            lig[(r['auth_asym_id'],r['label_comp_id'],r['auth_seq_id'])].append((r['label_atom_id'],r['type_symbol'].upper(),xyz))
    H=collections.defaultdict(list);S=collections.defaultdict(list)
    for r in hel:
        c=r.get('beg_auth_asym_id') or r.get('beg_label_asym_id')
        if 'HELX' in r.get('conf_type_id',''):
            try:H[c].append((int(r.get('beg_auth_seq_id') or r.get('beg_label_seq_id')),int(r.get('end_auth_seq_id') or r.get('end_label_seq_id'))))
            except (TypeError,ValueError):pass
    for r in sh:
        try:S[r['beg_auth_asym_id']].append((int(r['beg_auth_seq_id']),int(r['end_auth_seq_id'])))
        except (TypeError,ValueError):pass
    out={}
    for c,A in ca.items():
        A=[a for a in A]
        ss=''.join('H' if any(a<=n<=b for a,b in H[c]) else 'E' if any(a<=n<=b for a,b in S[c]) else '-' for n,_ in A)
        out[c]={'n':[n for n,_ in A],'p':[p for _,p in A],'s':ss}
        if clean:out[c]['r']=resn[c]
    # a nucleic acid chain: one point for each unit, the phosphorus where there is one, the first sugar carbon otherwise
    nout={}
    for c,A in na.items():
        seen={}
        for n,nm,p in A:
            if n not in seen or nm=='P':seen[n]=p
        nout[c]={'n':sorted(seen),'p':[seen[n] for n in sorted(seen)]}
    return {'ch':out,'na':nout,'lig':dict(lig),'txt':t}
if __name__=='__main__':
    import sys
    for f in sys.argv[1:]:
        d=read(f)
        print(f,{c:(len(v['n']),v['s'].count('H'),v['s'].count('E')) for c,v in d['ch'].items()},
              {k:len(v) for k,v in d['lig'].items()})
