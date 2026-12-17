
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["029"] = { zh: {"s3":"序列ID","s4":"预测结果","s5":"原始序列","s6":"提取到的原始结构","s7":"标准结构","s27":"反密码子起始位置","s28":"✅ 示例已载入，请点击“解析提取”","s8":"❌ 无数据可复制","s9":"✅ 已复制结果到剪贴板","s10":"✅ 已复制","s11":"✅ 已复制结果到剪贴板","s12":"✅ 已复制","s13":"❌ 复制失败，请手动复制","s14":"❌ 无数据可下载","s15":"✅ 表格已导出","s16":"✅ 表格已导出","s17":"❌ 请先选择ARWEN或ARAGORN输出文件","s18":"❌ 请粘贴ARWEN或ARAGORN输出文本","s19":"✅ 成功解析 ","s20":" 条tRNA记录","s21":"✅ 解析完成，共 ","s22":" 条","s23":"⚠️ 未提取到有效记录，请检查文本是否包含ARWEN的“Primary sequence for”结构行或ARAGORN的“Secondary structure (bracket notation) for”结构块（ARAGORN需启用-br）","s24":"✅ 已读取：","s25":"✅ 文件 ","s26":" 加载成功"}, en: {"s3":"Sequence ID","s4":"Prediction","s5":"Raw Sequence","s6":"Extracted Raw Structure","s7":"Standard Structure","s27":"Anticodon Start","s28":"✅ Example loaded. Click \"Parse & Extract\".","s8":"❌ No data to copy","s9":"✅ Results copied to clipboard","s10":"✅ Copied","s11":"✅ Results copied to clipboard","s12":"✅ Copied","s13":"❌ Copy failed, please manually copy","s14":"❌ No data to download","s15":"✅ Table exported","s16":"✅ Table exported","s17":"❌ Please select an ARWEN or ARAGORN output file first","s18":"❌ Please paste the ARWEN or ARAGORN output text","s19":"✅ Successfully parsed ","s20":" tRNA records","s21":"✅ Parsing complete, ","s22":" records found","s23":"⚠️ No valid records extracted. Please check for ARWEN \"Primary sequence for\" structure blocks or ARAGORN \"Secondary structure (bracket notation) for\" blocks (enable -br in ARAGORN).","s24":"✅ Loaded: ","s25":"✅ File ","s26":" loaded successfully"} };

const __i18nT = window.SITE_I18N.t.bind(null, "029");
const ARWEN_EXAMPLE = `
------------------------------
ARWEN v1.2   Dean Laslett
------------------------------

Please reference the following paper if you use this
program as part of any published research.

Laslett, D. and Canback, B. (2008) ARWEN: a
program to detect tRNA genes in metazoan mitochondrial
nucleotide sequences
Bioinformatics, 24(2); 172-175.


Searching for Metazoan mitochondrial tRNA genes
Assuming circular topology, search wraps around ends
Searching both strands
Using Vertebrate Mitochondrial genetic code


s1 [organism=Alectoris magna] 
16829 nucleotides in sequence
Mean G+C content = 45.1%
 
1.
 
 
 
               a
             c-g
             a-t
             a-t
             g-c
             g-c
             c-g
             g-c     ta
            t   tggaa  g
     ata   a    +!!!!  a
    a   tcg     gcctt  a
    a   !!!     t    ca
    c   agc     a
     caa   a    g
            c aa
            t-a
            c-g
            a-t
            g-c
           c   c
           t   a
            tac
 
 
 
    mtRNA-Val(tac)
    71 bases, %GC = 45.1
    Sequence [884,954]
 


Primary sequence for mtRNA-Val(tac)
caaggcgtagctataaaccaaagcactcagcttacacctgaaagatgccttcaaagataaggtcgccttga
(((((((  (((ddddddddd))) .((((  AAA  )))).    (((((ttttttt))))))))))))


 
2.
 
                 ca
                c
               t
             g-c
             c-g
             t-a
             a-t
             g-c
             c c
             g-c     ta
            t   tctcc  a
   tcga    g    !!!!!  a
   c   gacg     agagg  c
   g   :!!!     c    tt
   g   atgc     c
    taa    a    c
            a-tc
            a-t
            a-t
            g-c
            g-c
           c   c
           t   g
            taa
 
 
 
    mtRNA-Leu(taa)
    77 bases, %GC = 53.2
    Sequence [2571,2647]
 


Primary sequence for mtRNA-Leu(taa)
gctagcgtggcagagctcggtaaatgcaaaaggcttaagccctttccccagaggttcaaatcctctccctagctcca
(((((.(  (((.dddddddddd.))) (((((  AAA  )))))    (((((ttttttt)))))).)))))


 
3.
 
 
 
               t
             a-t
             g-c
             g-c
             a-t
             a c
             g-c
             c-g
             g-c     taa
            t   tctcc   c
      ag   g    !!!!!   a
     a  tcc     agagg   a
     t  !!!     t    taa
     a  agg     a
      aa   a    c
            c-ga
            c-g
            a-t
            c-g
            t-a
           a   a
           t   a
            gat
 
 
    mtRNA-Ile(gat)
    73 bases, %GC = 43.8
    Sequence [3628,3700]
 


Primary sequence for mtRNA-Ile(gat)
aggaagcgtgcctgaataaaaggaccactatgataaagtggacatagaggtaaaacaatcctctcgcctcctt
((((.(((  (((ddddddd))) (((((  AAA  )))))    (((((ttttttttt)))))))).))))


 
4.
 
 
 
               g
             c-g
             t-a
             a-t
             g-c
             a-t
             a-t
             a-t
             a-t     tt
            t   catcc  a
     ga    a    !!!!!  g
    a  tata     gtagg  c
    g  +!!!     t    tt
    g  gtat     g
     ga    g    t
            a-tt
            a-t
            g-c
            a-t
            g-c
           t   t
           t   a
            ttg
 
 
    mtRNA-Gln(ttg)
    73 bases, %GC = 34.2
    Sequence c[3704,3776]
 


Overlap with 5: mtRNA-Met(cat) [3774,3844]


Primary sequence for mtRNA-Gln(ttg)
ctagaaaataatatagagggagtatgaagagttttgatctcttttgtgtaggttcgattcctacttttctagg
((((((((  ((((ddddddd)))) (((((  AAA  )))))    (((((ttttttt)))))))))))))


 
5.
 
 
 
               a
             t-a
             a-t
             g-c
             t-a
             a-t
             g-c
             g-c
             g-c     cc
            t   cttcc  a
      a    c    !!:!!  a
     a tcga     gatgg  t
     t !!!!     t    tt
     c agct     a
      a    a    a
            t-aa
            t+g
            g-c
            g-c
            g-c
           c   c
           c   a
            cat
 
 
    mtRNA-Met(cat)
    71 bases, %GC = 46.5
    Sequence [3774,3844]
 


Overlap with 4: mtRNA-Gln(ttg) c[3704,3776]


Primary sequence for mtRNA-Met(cat)
tagtagggtcagctaatcaagctattgggcccataccccgaaaatgatggtttaaccccttcccctactaa
((((((((  ((((ddddd)))) (((((  AAA  )))))    ((.((ttttttt)).))))))))))


 
6.
 
                 c
                c
               g
             a-t
             g-c
             a-t
             a-t
             a-t
             c-g
             t-a     tc
            t   ttctc  a
   caat    a    !!!!!  a
  c    tagg     aagag  a
  g    ! !!     t    tt
  c    aacc     a
  ctcaa    a    a
            a-ta
            a-t
            g-c
            g-c
            c-g
           c   a
           t   a
            tca
 
 
 
    mtRNA-Trp(tca)
    78 bases, %GC = 38.5
    Sequence [4883,4960]
 


Primary sequence for mtRNA-Trp(tca)
agaaacttaggattaaccgcctcaaaaccaaaggccttcaaagccttaaataagagttaaactctcttagtttctgcc
(((((((  ((.(dddddddddddd).)) (((((  AAA  )))))    (((((ttttttt))))))))))))


 
7.
 
 
 
               a
             a-t
             a-t
             g-c
             g-c
             t+g
             t-a
             g-c     tg
            t   tgtcc  t
      a    a    !!!!!  a
     g ttcg     acagg  a
     t !!!!     t    gt
     t aagc     a
      a    g    g
            t-aa
            t+g
            t-a
            g-c
            g+t
           t   c
           t   a
            tgc
 
 
 
    mtRNA-Ala(tgc)
    69 bases, %GC = 42.0
    Sequence c[4965,5033]
 


Primary sequence for mtRNA-Ala(tgc)
aaggttgtagcttagttaaagcgtttggtttgcactcagaagatacagggtaatgtcctgtcagcctta
(((((((  ((((ddddd)))) (((((  AAA  )))))    (((((ttttttt))))))))))))


 
8.
 
 
 
               g
             t-a
             a-t
             g-c
             g-c
             c-g
             a-t
             g-c     ga
            g   taccc  a
     ta    a    +!!!!  g
    a  atcg     gtggg  c
   g   !+!!    t     at
   g   tggc     a
    tgc    g     a
            t-aat
            c-g
            t-a
            a-t
            g-c
           c   a
           t   a
            gtt
 
 
 
    mtRNA-Asn(gtt)
    73 bases, %GC = 49.3
    Sequence c[5037,5109]
 


Primary sequence for mtRNA-Asn(gtt)
taggcaggagctaataggtgctggcgtctagctgttaactagaataatgtgggatcgaagcccatctgcctag
(((((((  ((((dddddddd)))) (((((  AAA  )))))     (((((ttttttt))))))))))))


 
9.
 
 
 
               t
             g-c
             a-t
             c-g
             c-g
             c-g
             t+g
             g-c     g
            t   cgtgt g
      a    a    !+!!!  a
       agtg     gtaca  a
     g !!!+     t    ct
       tcat     a
      t    g    g
            a-tt
            t-a
            g-c
            a-t
            g-c
           t   g
           t   a
            gca
 
 
 
    mtRNA-Cys(gca)
    66 bases, %GC = 48.5
    Sequence c[5112,5177]
 


Overlap with 10: mtRNA-Tyr(gta) c[5177,5247]


Primary sequence for mtRNA-Cys(gca)
gaccctgtagtgaagttcatgatgagttgcaagctcattgatgtacactaaggtgtgccggggtct
(((((((  ((((ddd)))) (((((  AAA  )))))    (((((tttttt))))))))))))


 
10.
 
 
 
               g
             g-c
             g+t
             t-a
             a-t
             a-t
             g-c
             a-t     tt
            t   tctcc  a
     ga    g    !!+!!  a
    t  gccg     agggg  a
    g  :!!!     c    tt
    t  aggc     a
     aa    g    t
            t.tt
            t.t
            a-t
            g-c
            g-c
           c   t
           t   g
            gta
 
 
 
    mtRNA-Tyr(gta)
    71 bases, %GC = 45.1
    Sequence c[5177,5247]
 


Overlap with 9: mtRNA-Cys(gca) c[5112,5177]


Primary sequence for mtRNA-Tyr(gta)
ggtaagatggccgagtgtaaaggcgttaggctgtagtcctttttacaggggttaaattcctcttcttatcg
(((((((  (((.ddddddd.))) ..(((  AAA  )))..    (((((ttttttt))))))))))))


 
11.
 
 
 
               g
             a-t
             a-t
             g-c
             a-t
             a-t
             a-t
             g-c     tt
            a   cttcc  a
   gaat    a    !!+!!  g
  t    tacg     gaggg  c
  g    !!!!     t    tt
  g    atgc     g
   tttg    g    t
            g-ca
            t+g
            t-a
            g-c
            g-c
           c   a
           t   a
            tga
 
 
 
    mtRNA-Ser(tga)
    75 bases, %GC = 44.0
    Sequence c[6791,6865]
 


Primary sequence for mtRNA-Ser(tga)
aagaaagaagcattaagtggtttgatgcggttggcttgaaaccagcatgtgagggttcgattccttcctttcttg
(((((((  ((((ddddddddddd)))) (((((  AAA  )))))    (((((ttttttt))))))))))))


 
12.
 
 
                c
               a
             g-c
             a-t
             g-c
             a-t
             c a
             g-c
             t-a     ca
            t   tgtcc  a
      a    a    !!!!!  a
     c aatg     acagg  c
     c !!!!     c    tg
     a ttac     t
      a    a    a
            t-aa
            a-t
            g-c
            a a
            c-g
           t   a
           t   a
            gtc
 
 
 
    mtRNA-Asp(gtc)
    70 bases, %GC = 40.0
    Sequence [6868,6937]
 


Primary sequence for mtRNA-Asp(gtc)
gagacgttagtaaaccaattacatagacttgtcaagactaaatcacaggtgcaaaccctgtacatctcac
((((.((  ((((ddddd)))) (((.(  AAA  ).)))    (((((ttttttt))))))).))))


 
13.
 
 
 
               a
             c-g
             a-t
             t-a
             t-a
             a-t
             a-t
             g-c     t
            a   cccct
      ta   a    !!!!! t
     g  tcg     gggga a
     a  !!!    a     t
     a  agc     a
      cc   a     a
            c-gag
            t-a
            a-t
            g-c
            c-g
           c   a
           t   a
            ttt
 
 
 
    mtRNA-Lys(ttt)
    67 bases, %GC = 40.3
    Sequence [7623,7689]
 


Primary sequence for mtRNA-Lys(ttt)
cattaagaagctatgaaccagcactagccttttaagctagagaaaggggatatttcccccttaatga
(((((((  (((ddddddd))) (((((  AAA  )))))     (((((tttt))))))))))))


 
14.
 
 
 
               g
             t-a
             a-t
             g-c
             g-c
             a-t
             g-c
             g-c
             g-cgtaa
            g       c
      c    a        t
     g ttca         g
     a ++!!         g
     g gggt        g
      g    t      g
            t+gttg
            a-t
            g-c
            g-c
            g+t
           g   t
           t   a
            ttg
 
 
    TV-loop mtRNA-Gln(ttg)
    63 bases, %GC = 55.6
    Sequence c[8862,8924]
 


Primary sequence for TV-loop mtRNA-Gln(ttg)
taggaggggaacttcgagggggtttaggggtttgattcctgttgggggtcaatgccctcctag
((((((((  ((((ddddd)))) (((((  AAA  )))))ttttttttttttt))))))))


 
15.
 
 
 
               a
             t-a
             g-c
             c-g
             t-a
             c-g
             t-a
             t-a
             c-g     ca
            t   agacc  a
      a    a    !!!!!  t
     c tatg     tctgg  c
     t :!!!     a    ta
     a ttac     a
      a    g    g
            a-ta
            c t
            t.t
            g-c
            a-t
           c   a
           t   a
            tcc
 
 
    mtRNA-Gly(tcc)
    71 bases, %GC = 38.0
    Sequence [9312,9382]
 


Primary sequence for mtRNA-Gly(tcc)
tgctcttctagtatactaattacgactgacttccaatctttagaatctggtactaacccagagaagagcaa
((((((((  (((.ddddd.))) (..((  AAA  ))..)    (((((ttttttt)))))))))))))


 
16.
 
 
 
               c
             a-t
             g-c
             a-t
             a-t
             a-t
             g-c
             t-a     cc
            t   atatc  c
      a    a    !!!!!  a
     a tctg     tatag  a
     c !!!!     t    tc
     c agac     a
      a    a    g
            g-ca
            c-g
            t-a
            g-c
            g-c
           t   c
           t   g
            tcg
 
 
 
    mtRNA-Arg(tcg)
    69 bases, %GC = 43.5
    Sequence [9735,9803]
 


Primary sequence for mtRNA-Arg(tcg)
agaaagttagtctaaccaagacagctggtttcggcccagcagattatagtcaacccctataactttctc
(((((((  ((((ddddd)))) (((((  AAA  )))))    (((((ttttttt))))))))))))


 
17.
 
 
 
               c
             g-c
             c-g
             t c
             a-t
             g-c
             t-a
             a-t     ta
            t   tcctc  a
      a    a    !!!!!  a
     a tttg     aggag  c
     c !!!!     t    tt
     c aaac     a
      c    a    a
            t-aa
            t-a
            a-t
            g-c
            a-t
           t   t
           t   a
            gtg
 
 
 
    mtRNA-His(gtg)
    69 bases, %GC = 34.8
    Sequence [11472,11540]
 


Primary sequence for mtRNA-His(gtg)
gctagtatagtttaacccaaacattagattgtgattctaaaaataggagttcaaatctccttactcgcc
((.((((  ((((ddddd)))) (((((  AAA  )))))    (((((ttttttt))))))))).))


 
18.
 
 
 
               a
             g-c
             a-t
             g-c
             g-c
             g-c
             g-c
             g-c     caa
        cgatg   ggctc   a
      cc        !!!!!   t
     a          ccgag  t
     a          t    ct
      at        a
        cagc    c
            a-tg
            a c
            g-c
            a-t
            a-t
           c   a
           t   a
            gct
 
 
 
    D-loop mtRNA-Ser(gct)
    69 bases, %GC = 55.1
    Sequence [11541,11609]
 


Primary sequence for D-loop mtRNA-Ser(gct)
gaggggggtagcccaaatcagcaagaactgctaattcctgcatccgagctttaaacctcggccccctca
(((((((ddddddddddddddd(.(((  AAA  ))).)    (((((tttttttt))))))))))))


 
19.
 
 
 
               a
             a-t
             c-g
             t-a
             t-a
             t-a
             t-a
             a-t     tc
            a   gaacc  a
     aa    a    !!!!!  a
    a  tagg     cttgg  c
    a  !!!!     t    tg
    g  atcc     a
     ca    a    c
            c tt
            t-a
            g-c
            g-c
            t+g
           c   a
           t   g
            tag
 
 
 
    mtRNA-Leu(tag)
    71 bases, %GC = 38.0
    Sequence [11610,11680]
 


Primary sequence for mtRNA-Leu(tag)
acttttaaaggataaaagcaatccactggtcttaggagccattcatcttggtgcaactccaagtaaaagta
(((((((  ((((ddddddd)))) .((((  AAA  )))).    (((((ttttttt))))))))))))


 
20.
 
 
                c
               t
             t-a
             a-t
             c-g
             t-a
             c-g
             t-a
             a-t
             a-t    cca
            t   cttc   c
     aa    a    !!!!   c
    t  tttg     gaag  t
    a  !!!!    t    ac
     a aaac     c
      a    a     a
            t-aaa
            t-a
            g-c
            g-c
            t-a
           c   a
           t   a
            tgt
 
 
    mtRNA-Thr(tgt)
    73 bases, %GC = 31.5
    Sequence [14646,14718]
 


Overlap with 21: mtRNA-Pro(tgg) c[14716,14787]


Primary sequence for mtRNA-Thr(tgt)
tactctaatagtttaataaaaaacattggtcttgtaaaccaaaaactgaagactccacccttcttagagtatc
((((((((  ((((dddddd)))) (((((  AAA  )))))     ((((tttttttt))))))))))))


 
21.
 
 
 
               t
             t-a
             c-g
             a-t
             g-c
             a-t
             a-t
             a-t
             g+t     aga
            t   tctcc   a
     ta    a    !!+!!   a
    t  tttg     agggg   t
    t  !!!!          ggt
     t aaac     g
      a    a   a
            c-g
            c-g
            a-t
            g-c
            c-g
           t   a
           t   g
            tgg
 
 
    mtRNA-Pro(tgg)
    72 bases, %GC = 40.3
    Sequence c[14716,14787]
 


Overlap with 20: mtRNA-Thr(tgt) [14646,14718]


Primary sequence for mtRNA-Pro(tgg)
tcagaaagtagtttattttaaaacaccagctttgggagctggagaggggggttaaagacctctttttctgat
((((((((  ((((dddddd)))) (((((  AAA  )))))  (((((ttttttttt)))))))))))))


 
22.
 
 
 
               t
             t-a
             g+t
             t-a
             t-a
             c-g
             c-g
             c-g
             g-c     gga
            t   gaacc   t
      a    a    !!!!!   t
     g gttg     cttgg  t
     a !!!!     c    ag
       caac     t
      a    g    g
            a-ta
            t+g
            g-c
            g-c
            c-g
           t   a
           t   a
            ttc
 
 
    mtRNA-Glu(ttc)
    71 bases, %GC = 47.9
    Sequence c[15315,15385]
 


Primary sequence for mtRNA-Glu(ttc)
tgttcccgtagttgagaacaacgatggcttttcaagccgtagtccttggagtttaggccaagcgggaatat
((((((((  ((((dddd)))) (((((  AAA  )))))    (((((tttttttt)))))))))))))


 
23.
 
                 c
                c
               c
             g-c
             t-a
             a-t
             t+g
             a-t
             c-g
             a a     a
            t   tacgt t
     tt    a    !!!!!  t
    a  atat     atgca  a
    c  !!!     t     cg
    c  tatc     a
     gc    a     t
            t-aaa
            a-t
            t-a
            a-t
            t-a
           a   c
           t   g
            ggg
 
 
 
    mtRNA-Pro(ggg)
    73 bases, %GC = 32.9
    Sequence c[15442,15514]
 


Primary sequence for mtRNA-Pro(ggg)
gtatacatatatattaccgctatcatatatatggggcatataaatatatgcacgattatgcatagtgtacccc
((((((.  .(((ddddddd))). (((((  AAA  )))))     (((((tttttt))))).))))))


 
24.
 
 
 
               a
             g-c
             c a
             c-g
             c-g
             a-t
             c-g
             a-t    ca
            t   ccat  t
     aa    a    !!!!  a
    c  ttcg     ggta  c
    c  !!!!     t   cc
     c aagc     a
      a    a    g
            t-aa
            g+t
            a-t
            c-g
            a-t
           c   a
           t   g
            gaa
 
 
 
    mtRNA-Phe(gaa)
    68 bases, %GC = 45.6
    Sequence [16539,16606]
 


Primary sequence for mtRNA-Phe(gaa)
gcccacatagcttaacccaaagcatgacactgaagatgttaagatggtacccatactacctgtggaca
(.(((((  ((((dddddd)))) (((((  AAA  )))))    ((((ttttttt))))))))).)




tRNA Anticodon Frequency
AAA Phe       GAA Phe  1    CAA Leu       TAA Leu  1    
AGA Ser       GGA Ser       CGA Ser       TGA Ser  1    
ACA Cys       GCA Cys  1    CCA Trp       TCA Trp  1    
ATA Tyr       GTA Tyr  1    CTA Pyl       TTA Stop      
AAG Leu       GAG Leu       CAG Leu       TAG Leu  1    
AGG Pro       GGG Pro  1    CGG Pro       TGG Pro  1    
ACG Arg       GCG Arg       CCG Arg       TCG Arg  1    
ATG His       GTG His  1    CTG Gln       TTG Gln  2    
AAC Val       GAC Val       CAC Val       TAC Val  1    
AGC Ala       GGC Ala       CGC Ala       TGC Ala  1    
ACC Gly       GCC Gly       CCC Gly       TCC Gly  1    
ATC Asp       GTC Asp  1    CTC Glu       TTC Glu  1    
AAT Ile       GAT Ile  1    CAT Met  1    TAT Met       
AGT Thr       GGT Thr       CGT Thr       TGT Thr  1    
ACT Ser       GCT Ser  1    CCT Stop      TCT Stop      
ATT Asn       GTT Asn  1    CTT Lys       TTT Lys  1    

tRNA Codon Frequency
TTT Phe       TTC Phe  1    TTG Leu       TTA Leu  1    
TCT Ser       TCC Ser       TCG Ser       TCA Ser  1    
TGT Cys       TGC Cys  1    TGG Trp       TGA Trp  1    
TAT Tyr       TAC Tyr  1    TAG Pyl       TAA Stop      
CTT Leu       CTC Leu       CTG Leu       CTA Leu  1    
CCT Pro       CCC Pro  1    CCG Pro       CCA Pro  1    
CGT Arg       CGC Arg       CGG Arg       CGA Arg  1    
CAT His       CAC His  1    CAG Gln       CAA Gln  2    
GTT Val       GTC Val       GTG Val       GTA Val  1    
GCT Ala       GCC Ala       GCG Ala       GCA Ala  1    
GGT Gly       GGC Gly       GGG Gly       GGA Gly  1    
GAT Asp       GAC Asp  1    GAG Glu       GAA Glu  1    
ATT Ile       ATC Ile  1    ATG Met  1    ATA Met       
ACT Thr       ACC Thr       ACG Thr       ACA Thr  1    
AGT Ser       AGC Ser  1    AGG Stop      AGA Stop      
AAT Asn       AAC Asn  1    AAG Lys       AAA Lys  1    

Number of tRNA genes = 24
Number of TV replacement loop tRNA genes = 1
Number of D replacement loop tRNA genes = 1
tRNA GC range = 31.5% to 55.6%
`;
(function() {
            'use strict';

            const fileInput = document.getElementById('arwenFile');
            const textInput = document.getElementById('arwenText');
            const msgTip = document.getElementById('msgTip');
            const parseBtn = document.getElementById('parseBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultBody = document.getElementById('resultBody');
            const copyTableBtn = document.getElementById('copyTableBtn');
            const downloadCsvBtn = document.getElementById('downloadCsvBtn');
            const toolbarTip = document.getElementById('toolbarTip');

            let parsedData = [];

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip || el === toolbarTip) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (!str) return '';
                return str.replace(/[&<>"]/g, function(m) {
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }

            function parseArwenOutput(text) {
                const lines = text.split(/\r?\n/);
                const rawItems = [];
                let i = 0;
                const n = lines.length;

                function isRulerLine(s) {
                    return /^[\d\s.]+$/.test(s) && s.indexOf('.') >= 0;
                }

                function isSequenceLine(s) {
                    return /^[ACGTUNRYSWKMBDHV]+$/i.test(s);
                }

                function isStructureLine(s) {
                    return /^[().A-Za-z\s]+$/.test(s) && /[()]/.test(s);
                }

                while (i < n) {
                    const line = lines[i].trim();
                    const isPrimaryHeading = line.startsWith('Primary sequence for');
                    const isSecondaryHeading = line.startsWith('Secondary structure (bracket notation) for');
                    if (isPrimaryHeading || isSecondaryHeading) {
                        let displayName = line.replace(isSecondaryHeading ? 'Secondary structure (bracket notation) for' : 'Primary sequence for', '').trim();
                        if (isSecondaryHeading && /^tRNA domain/i.test(displayName)) {
                            i++;
                            continue;
                        }

                        let blockTitle = '';
                        for (let j = i - 1; j >= 0; j--) {
                            let raw = lines[j].trim();
                            if (raw === '') continue;
                            if (/^trn[A-Za-z0-9]+$/.test(raw)) {
                                blockTitle = lines[j].replace(/^\s+/, ''); 
                                break;
                            }
                        }
                        if (!blockTitle) {
                            blockTitle = displayName;
                        }

                        let k = i + 1;
                        while (k < n && lines[k].trim() === '') k++;
                        let seqLine = k < n ? lines[k].trim() : '';

                        if (isPrimaryHeading && isRulerLine(seqLine)) {
                            i++;
                            continue;
                        }

                        if (!isSequenceLine(seqLine)) {
                            i++;
                            continue;
                        }

                        let m = k + 1;
                        while (m < n && lines[m].trim() === '') m++;
                        let structLine = m < n ? lines[m].trim() : '';

                        if (!isStructureLine(structLine)) {
                            i++;
                            continue;
                        }

                        seqLine = seqLine.toUpperCase().replace(/T/g, 'U');

                        const maxLen = Math.max(seqLine.length, structLine.length);
                        seqLine = seqLine.padEnd(maxLen, '.');
                        structLine = structLine.padEnd(maxLen, '.');

                        rawItems.push({
                            blockTitle: blockTitle,
                            displayName: displayName,
                            rawSeq: seqLine,
                            rawStruct: structLine
                        });
                        i = m + 1;
                    } else {
                        i++;
                    }
                }

                const countMap = {};
                const results = [];
                for (const item of rawItems) {
                    const base = item.blockTitle;
                    if (!countMap[base]) countMap[base] = 0;
                    countMap[base]++;
                    const suffix = countMap[base] > 1 ? `_${countMap[base]}` : '';
                    const uniqueName = base + suffix;
                    const cleanStruct = item.rawStruct.replace(/[^()]/g, '.');
                    const acIndex = item.rawStruct.indexOf('AAA');
                    results.push({
                        name: uniqueName,
                        displayName: item.displayName,
                        rawSeq: item.rawSeq,
                        rawStruct: item.rawStruct,
                        cleanStruct: cleanStruct,
                        anticodonStart: acIndex >= 0 ? acIndex + 1 : ''
                    });
                }
                return results;
            }

            function renderResults(data) {
                if (!data || data.length === 0) {
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    return;
                }
                emptyResult.style.display = 'none';
                resultArea.style.display = 'block';

                let tbody = '';
                data.forEach((item, idx) => {
                    tbody += `<tr>
                        <td>${idx + 1}</td>
                        <td class="tRNA-id">${escapeHtml(item.name)}</td>
                        <td>${escapeHtml(item.displayName)}</td>
                        <td><span class="seq-area-small">${escapeHtml(item.rawSeq)}</span></td>
                        <td><span class="seq-area-small struct-cleaned">${escapeHtml(item.cleanStruct)}</span></td>
                        <td>${item.anticodonStart}</td>
                        <td><span class="seq-area-small">${escapeHtml(item.rawStruct)}</span></td>
                    </tr>`;
                });
                resultBody.innerHTML = tbody;
                copyTableBtn.disabled = false;
                downloadCsvBtn.disabled = false;
            }

            function getTsvRows(data) {
                const header = [__i18nT('s3'), __i18nT('s4'), __i18nT('s5'), __i18nT('s7'), __i18nT('s27'), __i18nT('s6')];
                const rows = [header];
                data.forEach(item => {
                    rows.push([item.name, item.displayName, item.rawSeq, item.cleanStruct, item.anticodonStart, item.rawStruct]);
                });
                return rows;
            }

            function getCsvContent(rows) {
                return rows.map(row => row.map(cell => {
                    if (typeof cell === 'string' && (cell.includes(',') || cell.includes('"'))) {
                        return '"' + cell.replace(/"/g, '""') + '"';
                    }
                    return cell;
                }).join(',')).join('\n');
            }

            function copyTable() {
                if (parsedData.length === 0) {
                    showMsg(toolbarTip, __i18nT('s8'), 'error');
                    return;
                }
                const rows = getTsvRows(parsedData);
                const tsv = rows.map(row => row.join('\t')).join('\n');
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(tsv).then(() => {
                        showMsg(toolbarTip, __i18nT('s9'), 'success');
                        toast(__i18nT('s10'));
                    }).catch(() => fallbackCopy(tsv));
                } else {
                    fallbackCopy(tsv);
                }
            }

            function fallbackCopy(text) {
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(toolbarTip, __i18nT('s11'), 'success');
                    toast(__i18nT('s12'));
                } catch (e) {
                    showMsg(toolbarTip, __i18nT('s13'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadCsv() {
                if (parsedData.length === 0) {
                    showMsg(toolbarTip, __i18nT('s14'), 'error');
                    return;
                }
                const rows = getTsvRows(parsedData);
                const csv = '\uFEFF' + getCsvContent(rows);
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'arwen_trna_extract.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(toolbarTip, __i18nT('s15'), 'success');
                toast(__i18nT('s16'));
            }

            function doParse() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                let content = '';
                if (mode === 'file') {
                    const file = fileInput.files[0];
                    if (!file) {
                        showMsg(msgTip, __i18nT('s17'), 'error');
                        return;
                    }
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        content = e.target.result;
                        processContent(content);
                    };
                    reader.readAsText(file);
                } else {
                    content = textInput.value.trim();
                    if (!content) {
                        showMsg(msgTip, __i18nT('s18'), 'error');
                        return;
                    }
                    processContent(content);
                }
            }

            function loadExample() {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();
                textInput.value = ARWEN_EXAMPLE;
                showMsg(msgTip, __i18nT('s28'), 'success');
            }

            function processContent(content) {
                parsedData = parseArwenOutput(content);
                renderResults(parsedData);
                if (parsedData.length > 0) {
                    showMsg(msgTip, `${__i18nT('s19')}${parsedData.length}${__i18nT('s20')}`, 'success');
                    toast(`${__i18nT('s21')}${parsedData.length}${__i18nT('s22')}`);
                } else {
                    showMsg(msgTip, __i18nT('s23'), 'warn');
                }
            }

            window.switchInput = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fileInput.disabled = false;
                    textInput.disabled = true;
                    textInput.value = '';
                } else {
                    fileInput.disabled = true;
                    fileInput.value = '';
                    textInput.disabled = false;
                }
                parsedData = [];
                renderResults([]);
                copyTableBtn.disabled = true;
                downloadCsvBtn.disabled = true;
                msgTip.innerHTML = '';
                toolbarTip.innerHTML = '';
            };

            fileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    textInput.value = ev.target.result;
                    showMsg(msgTip, `${__i18nT('s24')}${file.name}`, 'success');
                    toast(`${__i18nT('s25')}${file.name}${__i18nT('s26')}`);
                };
                reader.readAsText(file);
            });

            parseBtn.addEventListener('click', doParse);
            exampleBtn.addEventListener('click', loadExample);
            copyTableBtn.addEventListener('click', copyTable);
            downloadCsvBtn.addEventListener('click', downloadCsv);

            textInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    doParse();
                }
            });

            switchInput();
            renderResults([]);
        })();
