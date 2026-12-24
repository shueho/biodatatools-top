const toolConfig = [
    {
        categoryName: "序列处理",
        categoryIcon: '<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(.5 .5) scale(0.1796875)"><path fill="#70899f" fill-rule="evenodd" d="M84 5C78 12 75 18 75 26L75 33 69 33C50 35 33 52 33 70L33 75 27 75C9 75 -8 92 4 99C8 100 10 100 15 96L18 93 27 101C34 109 35 110 34 111C33 113 32 113 29 110C23 105 20 109 26 114C28 116 29 118 28 119C28 120 29 122 29 124C36 136 53 119 53 102L53 96 60 95C79 92 93 77 95 59L95 53 99 53C110 55 128 44 128 36C128 32 124 29 120 29C117 29 116 28 114 26C110 23 108 22 107 25C107 26 108 27 110 30C113 33 113 33 111 34C110 36 109 35 101 27L92 19 95 16C99 11 100 8 99 5C96 -2 90 -2 84 5M100 18C100 18 100 20 101 20C103 21 105 21 105 18C105 16 101 15 100 18M90 27C90 35 91 37 95 38C105 39 105 38 97 31C90 24 90 24 90 27M68 49C67 49 69 51 73 55C79 62 80 62 80 56C80 49 74 46 68 49M59 52C57 53 57 53 60 57C65 62 61 66 56 60C53 58 51 58 51 61C51 63 65 77 67 77C69 77 77 69 77 67C77 66 62 51 61 51C61 51 60 52 59 52M65 66C65 68 66 70 68 70C70 70 70 68 69 66C67 65 66 65 65 66M48 73C48 80 48 80 56 80L61 80 55 73L48 67 48 73M24 91C24 91 27 95 31 99C37 105 38 105 38 103C38 98 37 93 35 92C33 91 24 90 24 91M17 101C15 102 16 105 18 105C20 105 21 103 20 101C18 100 18 100 17 101"/><path fill="#8fd4f4" fill-rule="evenodd" d="M85 6C79 13 78 16 78 27C77 37 77 37 83 38L88 38 88 31C88 23 88 21 94 15C102 5 94 -3 85 6M82 54C82 71 65 86 51 82C28 76 15 76 6 85C-4 95 5 102 16 93C23 87 28 87 43 92C67 99 91 83 93 59C93 50 93 49 87 48L82 48 82 54"/><path fill="#f2a0ad" fill-rule="evenodd" d="M115 34C114 35 110 37 107 39L102 41 93 39C58 30 34 44 35 73L36 80 41 80L46 80 46 74C46 62 54 51 65 47C71 46 73 46 87 49C107 54 126 48 126 36C126 31 119 29 115 34M39 98C40 105 38 111 33 115C29 119 31 126 36 126C44 126 50 114 50 101C51 92 51 92 44 91L39 91 39 98"/></g></svg>',
        tools: [
{
    toolName: "GenBank特征提取",
    toolDesc: "支持上传GenBank文件/粘贴GenBank文本，提取基因、CDS、mRNA、内含子等特征序列。",
    toolIcon: "images/001.png",
    link: "ch/001.Genbank_feat_extract.html"
},

{
    toolName: "DNA/RNA/氨基酸序列拼接",
    toolDesc: "核酸（DNA/RNA）和蛋白质序列清洗拼接。",
    toolIcon: "images/006.png",
    link: "ch/006.Seq_concat.html"
},

{
    toolName: "批量FASTA转AXT",
    toolDesc: "将比对好的FASTA文件或文本转换为AXT成对比对格式。",
    toolIcon: "images/010.png",
    link: "ch/010.Fasta_to_AXT.html"
},

{
    toolName: "FASTA文件追加合并",
    toolDesc: "将多个FASTA文件合并为一个文件，并在序列ID前添加来源文件名前缀。",
    toolIcon: "images/013.png",
    link: "ch/013.Fasta_append_merge.html"
},

{
    toolName: "FASTA序列按顺序重命名",
    toolDesc: "导入FASTA序列，指定ID前缀与编号位数，按顺序生成新ID。",
    link: "ch/014.Fasta_rename_by_order.html"
},

{
    toolName: "FASTA序列清洗工具",
    toolDesc: "批量清洗DNA/RNA/蛋白质FASTA序列，可删除或替换非允许字符。",
    toolIcon: "images/015.png",
    link: "ch/015.Sequence_cleaner.html"
},

{
    toolName: "FASTA序列提取/重命名",
    toolDesc: "从FASTA文件中提取指定序列，可选择是否修改序列ID。",
    link: "ch/018.Fasta_extract_rename.html"
},

{
    toolName: "FASTA序列分组提取",
    toolDesc: "根据序列分组表格将FASTA序列文件拆分为若干小文件。",
    link: "ch/027.Fasta_group_extract.html"
},

{
    toolName: "FASTA/Table格式相互转换",
    toolDesc: "自动识别输入是FASTA还是表格（Table）格式，一键完成两者之间的互相转换。",
    link: "ch/041.FASTA_Table_converter.html"
},

{
    toolName: "FASTA序列查看与提取工具（大文件）",
    toolDesc: "用于基因组级别FASTA文件的查看与序列提取。可从CDS、转录本等FASTA数据中按ID提取基因或转录本序列；不支持按染色体拆分导出，但支持预览。",
    link: "ch/053.FASTA_view_extract.html"
},

{
    toolName: "序列格式转换工具",
    toolDesc: "在常见生物序列文本格式之间互相转换。",
    link: "ch/060.Sequence_format_converter.html"
}
        ]
    },
    {
        categoryName: "密码子与序列统计",
        categoryIcon: '<svg viewBox="1 1 22 22" aria-hidden="true"><g fill="#eeb45f"><rect x="1.5" y="1.5" width="4.2" height="2"/><rect x="12.7" y="1.5" width="4.2" height="2"/><rect x="7.1" y="4.4" width="4.2" height="2"/><rect x="18.3" y="4.4" width="4.2" height="2"/><rect x="7.1" y="7.3" width="4.2" height="2"/><rect x="18.3" y="7.3" width="4.2" height="2"/><rect x="1.5" y="10.2" width="4.2" height="2"/><rect x="12.7" y="10.2" width="4.2" height="2"/><rect x="7.1" y="13.1" width="4.2" height="2"/><rect x="18.3" y="13.1" width="4.2" height="2"/></g><g fill="#72bce8"><rect x="7.1" y="1.5" width="4.2" height="2"/><rect x="18.3" y="1.5" width="4.2" height="2"/><rect x="1.5" y="4.4" width="4.2" height="2"/><rect x="12.7" y="4.4" width="4.2" height="2"/><rect x="1.5" y="7.3" width="4.2" height="2"/><rect x="12.7" y="7.3" width="4.2" height="2"/><rect x="7.1" y="10.2" width="4.2" height="2"/><rect x="18.3" y="10.2" width="4.2" height="2"/><rect x="1.5" y="13.1" width="4.2" height="2"/><rect x="12.7" y="13.1" width="4.2" height="2"/></g><g font-size="6.6" font-weight="700" text-anchor="middle"><text x="3.6" y="22.7" fill="#eeb45f">A</text><text x="9.2" y="22.7" fill="#72bce8">U</text><text x="14.8" y="22.7" fill="#eeb45f">G</text><text x="20.4" y="22.7" fill="#72bce8">C</text></g></svg>',
        tools: [
{
    toolName: "核酸到氨基酸序列翻译",
    toolDesc: "将蛋白编码基因序列翻译为氨基酸序列（支持简并/混合碱基智能翻译）。",
    toolIcon: "images/005.png",
    link: "ch/005.CDS_translate.html"
},

{
    toolName: "RSCU计算工具",
    toolDesc: "相对同义密码子使用度计算（RSCU）。",
    toolIcon: "images/002.png",
    link: "ch/002.RSCU.html"
},

{
    toolName: "CodonW指数在线计算",
    toolDesc: "参考CodonW源码在线计算T3s、C3s、A3s、G3s、Nc、GC3s与GC。",
    toolIcon: "images/012.png",
    link: "ch/012.CodonW_indices.html"
},

{
    toolName: "密码子位点拆分工具",
    toolDesc: "将多条FASTA序列按密码子位点（1、2、3）拆分为新序列。",
    link: "ch/033.Codon_position_split.html"
},

{
    toolName: "密码子各位点碱基组成统计",
    toolDesc: "计算密码子三个位点A/T/G/C碱基的频数或频率，支持密码子过滤。",
    toolIcon: "images/011.png",
    link: "ch/011.Codon_position_base_stats.html"
},

{
    toolName: "碱基组成统计",
    toolDesc: "批量统计FASTA序列的碱基频数、GC/AT含量及Skew值。",
    toolIcon: "images/009.png",
    link: "ch/009.Base_composition.html"
},

{
    toolName: "分组统计碱基/氨基酸使用情况",
    toolDesc: "导入FASTA序列并设置分组后按分组统计碱基或氨基酸的频数或频率。",
    link: "ch/016.Group_freq_stat.html"
},

{
    toolName: "变异位点提取工具",
    toolDesc: "从已比对的FASTA序列中提取所有变异位点。",
    link: "ch/034.Variant_site_extractor.html"
},

{
    toolName: "Expasy Protparam参数批量计算（蛋白质理化性质）",
    toolDesc: "导入蛋白/氨基酸序列，在网页中批量计算Expasy Protparam可以得到的所有参数。",
    toolIcon: "images/007.png",
    link: "ch/007.Protparam.html"
},

{
    toolName: "转换/颠换计算（多序列比对FASTA文件）",
    toolDesc: "计算比对好的多条序列两两之间的转换、颠换、总数及比值R，支持频数/频率输出。",
    link: "ch/051.Transition_transversion_matrix.html"
},

{
    toolName: "FASTA比对序列转单行序列（各位点频数统计）",
    toolDesc: "导入已比对的FASTA序列（DNA/RNA/氨基酸均可），按位点统计各字母的组成，转换为一行带注释的序列，用于绘制序列Logo或后续分析。",
    link: "ch/055.Fasta_alignment_consensus.html"
}
        ]
    },
    {
        categoryName: "注释与结构文件提取",
        categoryIcon: '<svg viewBox="1 4.8 22 14.4" aria-hidden="true"><g fill="#ec8c98"><rect x="1.5" y="5.2" width="5" height="3.2"/><rect x="17.6" y="10.4" width="4.9" height="3.2"/><rect x="1.5" y="15.6" width="5" height="3.2"/><rect x="12.3" y="5.2" width="4.8" height="3.2"/><rect x="7" y="10.4" width="4.8" height="3.2"/><rect x="12.3" y="15.6" width="4.8" height="3.2"/></g><g fill="#66bfae"><rect x="7" y="5.2" width="4.8" height="3.2"/><rect x="17.6" y="5.2" width="4.9" height="3.2"/><rect x="12.3" y="10.4" width="4.8" height="3.2"/><rect x="1.5" y="10.4" width="5" height="3.2"/><rect x="17.6" y="15.6" width="4.9" height="3.2"/><rect x="7" y="15.6" width="4.8" height="3.2"/></g></svg>',
        tools: [
{
    toolName: "GFF/GTF属性精简工具",
    toolDesc: "提取GFF/GTF文件属性列中指定的字段，去除不需要的信息，减小文件体积。",
    link: "ch/043.GFF_simplify.html"
},

{
    toolName: "基因密度计算工具",
    toolDesc: "基于GFF注释文件，使用滑动窗口法统计并计算基因密度。",
    link: "ch/044.GFF_gene_density.html"
},

{
    toolName: "GFF子集提取工具",
    toolDesc: "按染色体和特征类型从GFF文件提取子集，导出精简后的GFF文件。",
    link: "ch/045.GFF_filter.html"
},

{
    toolName: "GFF特征序列提取",
    toolDesc: "从基因组FASTA中按GFF注释提取特征序列，支持多段拼接、负链反向互补与上下游扩展。",
    link: "ch/052.GFF_feature_extract.html"
},

{
    toolName: "GFF属性展开工具",
    toolDesc: "将GFF属性字段展开为独立列，前8列保持原样，可自选特征类型与属性字段，支持缺失值填充与TSV/CSV导出。",
    link: "ch/054.GFF_attribute_expand.html"
},

{
    toolName: "Motif（MEME/MAST）结果解析器",
    toolDesc: "解析MEME/MAST输出文件并导出信息表格，便于在本工具集的BioStatPlot模块绘制结构域/基序示意图或进化树。",
    link: "ch/040.Motif_parser.html"
},

{
    toolName: "结构域/基序位置信息合并工具",
    toolDesc: "将长表格中同一ID的多条注释记录合并为一行，生成可用于本工具集绘图的表达式（如SP=1-25|TM=120-155|Kinase=200-420）。",
    link: "ch/042.Domain_annotation_merger.html"
}
        ]
    },
    {
        categoryName: "群体相关组学分析",
        categoryIcon: '<svg viewBox="2.2 2.2 19.6 19.6" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M10.5 6.7L6.5 10.2M13.5 6.7l4 3.5M6.2 14.1l1.3 2.7M17.8 14.1l-1.3 2.7M10.7 19h2.6" stroke="#8ea8c0" stroke-width="1.3"/><circle cx="12" cy="5" r="2.4" fill="#ec8c98"/><circle cx="5" cy="12" r="2.4" fill="#72bce8"/><circle cx="19" cy="12" r="2.4" fill="#72bce8"/><circle cx="8.5" cy="19" r="2.4" fill="#7dcb9e"/><circle cx="15.5" cy="19" r="2.4" fill="#7dcb9e"/></svg>',
        tools: [
{
    toolName: "DnaSP序列分组生成器",
    toolDesc: "快速生成用于DnaSP序列分组的TaxSet语句，减少手动分组的工作量。",
    link: "ch/017.TaxSet_generator.html"
},

{
    toolName: "PopART导入文件生成器",
    toolDesc: "从Arlequin输出文件（XML或纯文本）中提取单倍型序列和群体单倍型频数矩阵，生成NEXUS格式文件用于PopART绘制单倍型网络图。",
    link: "ch/019.PopART_nexus_generator.html"
},

{
    toolName: "SAMOVA地图预览",
    toolDesc: "上传或粘贴SAMOVA生成的HTML文件或源码，即可预览采样点分组情况。",
    link: "ch/020.Samova_geo_map.html"
},

{
    toolName: "ARP与HAP文件合并工具",
    toolDesc: "将DnaSP生成的ARP文件和HAP文件合并为单个ARP文件，可以用于导入SAMOVA软件。",
    link: "ch/021.Arp_hap_merger.html"
},

{
    toolName: "进化树叶标签重命名",
    toolDesc: "导入Newick/NEXUS格式进化树文件，批量修改叶标签（tips）名称，并按所选格式导出。",
    link: "ch/056.Tree_tip_rename.html"
},

{
    toolName: "物种丰度表分类解析",
    toolDesc: "将丰度表格中的分类信息（如d__Bacteria;k__Bacteria;p__Proteobacteria;...）拆分为域、界、门、纲、目、科、属、种，并按照某一等级进行分组求和，支持相对丰度计算及缺失等级补全。",
    link: "ch/035.Taxonomy_abundance_parser.html"
},

{
    toolName: "丰度表筛选与预处理",
    toolDesc: "对ASV/OTU/物种/基因丰度表进行筛选与预处理，支持按流行度阈值与相对丰度阈值进行筛选。",
    link: "ch/039.Abundance_table_filter.html"
},

{
    toolName: "物种注释格式转换",
    toolDesc: "实现单列分类字符串（d__Bacteria;p__Proteobacteria;...）与多列等级表格（Domain、Kingdom、Phylum...）之间的互相转换。",
    link: "ch/038.Taxonomy_format_converter.html"
}
        ]
    },
    {
        categoryName: "表格/矩阵处理与转换",
        categoryIcon: '<svg viewBox="2.4 2.4 19.2 19.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1.2" fill="#f6faff"/><path d="M4.2 3h15.6A1.2 1.2 0 0 1 21 4.2V8H3V4.2A1.2 1.2 0 0 1 4.2 3Z" fill="#8fc2eb"/><rect x="3" y="8" width="4.5" height="3.25" fill="#d9ecfb"/><rect x="12" y="8" width="4.5" height="3.25" fill="#fbf0d6"/><rect x="16.5" y="8" width="4.5" height="3.25" fill="#d9ecfb"/><rect x="7.5" y="11.25" width="4.5" height="3.25" fill="#fbf0d6"/><rect x="16.5" y="11.25" width="4.5" height="3.25" fill="#d9ecfb"/><rect x="3" y="14.5" width="4.5" height="3.25" fill="#fbf0d6"/><rect x="12" y="14.5" width="4.5" height="3.25" fill="#d9ecfb"/><path d="M7.5 8v13M12 8v13M16.5 8v13M3 11.25h18M3 14.5h18M3 17.75h18" stroke="#8fa9c1" stroke-width=".7"/><rect x="3" y="3" width="18" height="18" rx="1.2" fill="none" stroke="#8fa9c1" stroke-width="1.1"/></svg>',
        tools: [
{
    toolName: "宽表格与长表格数据互转工具",
    toolDesc: "在宽格式（多列变量）与长格式（变量-值对）之间灵活转换表格数据。",
    link: "ch/022.Wide_long_table_reshaping.html"
},

{
    toolName: "三角矩阵合并与拆分工具",
    toolDesc: "将完整方阵拆分为左下三角和右上三角矩阵，或将两个三角矩阵合并为完整方阵。",
    link: "ch/023.Triangular_matrix_tool.html"
},

{
    toolName: "三角矩阵重排工具",
    toolDesc: "导入左下三角矩阵，调整行/列顺序或选取子集，生成新的下三角矩阵及长格式数据。",
    link: "ch/024.Triangular_matrix_reorder.html"
},

{
    toolName: "长列表转下三角矩阵",
    toolDesc: "将三列数据（项目1-项目2-值）转换为下三角矩阵，支持顺序调整与子集选取。",
    link: "ch/026.Long_to_triangular.html"
},

{
    toolName: "表格合并工具",
    toolDesc: "支持左合并、右合并、内合并、外合并、水平拼接五种方式。",
    link: "ch/030.Table_merge_tool.html"
},

{
    toolName: "表格列展开工具",
    toolDesc: "将指定列中的分隔值展开为多行，其余列自动填充。支持任意分隔符（分号、逗号、空格、斜杠等）。",
    link: "ch/031.Table_column_explode.html"
},

{
    toolName: "矩阵标准化工具",
    toolDesc: "导入矩阵数据，按行/列进行标准化及相对值的计算。",
    link: "ch/032.Matrix_standardization.html"
},

{
    toolName: "经纬度格式互转工具",
    toolDesc: "经纬度格式转换工具，支持度分秒(DMS)与十进制之间的相互转换。",
    link: "ch/025.Geo_coordinate_converter.html"
},

{
    toolName: "Haversine距离矩阵生成器",
    toolDesc: "根据坐标点的经纬度，计算两两点位之间的大圆距离（单位：km）。",
    link: "ch/028.Haversine_distance_matrix.html"
}
        ]
    },
    {
        categoryName: "tRNA注释与可视化",
        categoryIcon: '<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(1.44 1.44) scale(.88)"><g fill="#72bce8" stroke="#72bce8" stroke-width="2.8" stroke-linejoin="round"><rect x="10.9" y="1.9" width="2.6" height="10.6" rx="1.3"/><rect x="12" y="8.3" width="8.4" height="4.8" rx="2.4"/><rect x="3.6" y="10.1" width="9" height="4.8" rx="2.4"/><rect x="10.8" y="12.2" width="2.5" height="9.2" rx="1.25"/><ellipse cx="12.05" cy="20.8" rx="2.15" ry="2"/><rect x="9.5" y="9.3" width="5.2" height="7" rx="2.6"/></g><g fill="#eff9ff"><rect x="10.9" y="1.9" width="2.6" height="10.6" rx="1.3"/><rect x="12" y="8.3" width="8.4" height="4.8" rx="2.4"/><rect x="3.6" y="10.1" width="9" height="4.8" rx="2.4"/><rect x="10.8" y="12.2" width="2.5" height="9.2" rx="1.25"/><ellipse cx="12.05" cy="20.8" rx="2.15" ry="2"/><rect x="9.5" y="9.3" width="5.2" height="7" rx="2.6"/></g><path d="M11.4 4.1h1.6M11.4 5.9h1.6M11.4 7.7h1.6M11.3 15.4h1.5M11.3 17h1.5" stroke="#7dcb9e" stroke-width="1.1" stroke-linecap="round"/><path d="M5.2 11.7v1.7M18.8 10v1.6" stroke="#ec8c98" stroke-width="1.3" stroke-linecap="round"/><path d="M10.85 20.95h.01M12 20.95h.01M13.15 20.95h.01" stroke="#ec8c98" stroke-width="1.15" stroke-linecap="round"/><circle cx="12.4" cy="12.3" r="1.15" fill="#ec8c98"/></g></svg>',
        tools: [
{
    toolName: "在线ARWEN tRNA基因预测",
    toolDesc: "在浏览器本地运行ARWEN v1.2.3，从FASTA序列中检测后生动物线粒体tRNA基因。",
    link: "ch/064.Online_ARWEN.html"
},

{
    toolName: "在线ARAGORN tRNA/tmRNA基因预测",
    toolDesc: "在浏览器本地运行ARAGORN v1.2.41，从FASTA序列中检测tRNA和tmRNA基因。",
    link: "ch/065.Online_ARAGORN.html"
},

{
    toolName: "ARWEN/ARAGORN tRNA二级结构提取",
    toolDesc: "从ARWEN或ARAGORN输出结果中提取tRNA二级结构式，方便后续绘图。",
    link: "ch/029.ARWEN_trna_extract.html"
},

{
    toolName: "tRNA二级结构图美化组图工具",
    toolDesc: "对MITOS或ViennaRNA RNAplot输出的tRNA二级结构图进行美化。",
    toolIcon: "images/004.png",
    link: "ch/004.Trna_structure_beautifier.html"
},

{
    toolName: "在线RNAplot与美化工具",
    toolDesc: "用序列与结构表达式直接绘制tRNA二级结构图，可导出原始SVG，也可生成美化组图与反密码子标注。",
    link: "ch/057.RNAplot_trna_structure.html"
},

{
    toolName: "tRNAScan-SE结构文件解析",
    toolDesc: "解析tRNAscan-SE输出的.ss文件，直接生成name、sequence、structure、anticodon_start四列表格，可粘贴到RNAplot绘图工具。",
    link: "ch/058.tRNAscan_ss_parser.html"
},

{
    toolName: "tRNAScan-SE结构图提取与组图",
    toolDesc: "从tRNAscan-SE结果页（保存的.html）中提取每条tRNA的结构图SVG、类型与反密码子，自动标注基因名并拼成组合图，可单独下载单图或整张组合图。",
    link: "ch/059.tRNAscan_svg_extractor.html"
}
        ]
    },
    {
        categoryName: "绘图与统计分析",
        categoryIcon: '<svg viewBox="2.6 2.5 18.8 18.8" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M4 4v16h16" stroke="#7e99b2" stroke-width="1.5"/><rect x="6.5" y="13" width="3" height="5" rx=".8" fill="#72bce8"/><rect x="11" y="10" width="3" height="8" rx="1" fill="#7dcb9e"/><rect x="15.5" y="14" width="3" height="4" rx=".8" fill="#72bce8"/><path d="M6.5 9l3.5-3 3 2 4-4" stroke="#e8ad55" stroke-width="1.7"/><g fill="#e8ad55"><circle cx="6.5" cy="9" r="1.1"/><circle cx="10" cy="6" r="1.1"/><circle cx="13" cy="8" r="1.1"/><circle cx="17" cy="4" r="1.1"/></g></svg>',
        tools: [
{
    toolName: "RSCU柱形图绘制",
    toolDesc: "支持单序列/多基因/多物种RSCU柱形图绘制。",
    toolIcon: "images/003.png",
    link: "ch/003.RSCU_plot.html"
},

{
    toolName: "基因排列可视化（基因重排图）",
    toolDesc: "用于展示基因排布及基因重排，支持区分正负链及非编码区的可视化。",
    toolIcon: "images/008.png",
    link: "ch/008.Visualize_gene_arrangement.html"
},

{
    toolName: "Gephi图例生成器",
    toolDesc: "从Gephi导出的网络图SVG中提取节点颜色，生成图例。",
    link: "ch/036.Gephi_legend_generator.html"
},

{
    toolName: "qPCR ΔΔCt分析工具",
    toolDesc: "按ΔΔCt法计算qPCR相对表达量，自选样本、基因、Ct值与分组列，自动平均技术重复孔并输出倍数变化。",
    link: "ch/061.qPCR_ddct_analysis.html"
},

{
    toolName: "qPCR标准曲线分析工具",
    toolDesc: "对qPCR标准曲线数据做线性回归，计算斜率、截距、决定系数R²与扩增效率。",
    link: "ch/062.qPCR_standard_curve.html"
}
        ]
    },
    {
        categoryName: "图片格式转换与合并",
        categoryIcon: '<svg viewBox="1.45 0.95 21.1 21.1" fill="none" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="6" width="8" height="11" rx="1.2" fill="#f0f9ff" stroke="#72bce8" stroke-width="1.4"/><circle cx="5" cy="9" r="1" fill="#ec8c98"/><path d="M3.5 15l2.2-2.1 1.6 1.4 1.2-1.1 1 1" stroke="#7dcb9e" stroke-width="1.4"/><rect x="13.5" y="6" width="8" height="11" rx="1.2" fill="#f0f9ff" stroke="#72bce8" stroke-width="1.4"/><circle cx="16" cy="9" r="1" fill="#ec8c98"/><path d="M14.5 15l2.2-2.1 1.6 1.4 1.2-1.1 1 1" stroke="#7dcb9e" stroke-width="1.4"/><path d="M10.7 8.3h2.6M11.9 7.1l1.4 1.2-1.4 1.2M13.3 15.7h-2.6M12.1 14.5l-1.4 1.2 1.4 1.2" stroke="#ec8c98" stroke-width="1.5"/></svg>',
        tools: [
{
    toolName: "SVG合并工具",
    toolDesc: "将多个SVG文件简单合并为一张大图，支持调整每行展示数量、间距和缩放。",
    link: "ch/037.SVG_merger.html"
},

{
    toolName: "SVG格式转换工具",
    toolDesc: "将SVG矢量图转换为PNG、JPG、WEBP、PDF等格式，可自定义尺寸与分辨率。",
    link: "ch/046.SVG_converter.html"
},

{
    toolName: "PDF格式转换工具",
    toolDesc: "将PDF页面转换为PNG、JPG或SVG格式，可自定义分辨率、尺寸与背景；SVG支持内置位图模式和PDFium矢量脚本模式。",
    link: "ch/066.PDF_converter.html"
},

{
    toolName: "图片格式转换工具",
    toolDesc: "在TIFF、PNG、JPG、WEBP之间批量转换，支持导入SVG和PDF，可设置TIFF压缩方式、DPI以及合并为多页TIFF。",
    link: "ch/067.TIFF_converter.html"
},

{
    toolName: "SVG批量改色工具",
    toolDesc: "提取SVG中的所有颜色，批量替换并实时预览。",
    link: "ch/047.SVG_recolor.html"
},

{
    toolName: "图片取色与配色提取工具",
    toolDesc: "导入本地图片或图片网址，在图上点选取色，或按指定颜色数量自动聚类提取配色，可导出R向量、Python列表等格式。",
    link: "ch/063.Image_color_extractor.html"
}
        ]
    },
    {
        categoryName: "生物文件与数据",
        categoryIcon: '<svg viewBox="2.3 1.6 20.8 20.8" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" fill="#f0f8ff" stroke="#72bce8" stroke-width="1.5"/><path d="M14 3v5h5" fill="#cfe6fa" stroke="#72bce8" stroke-width="1.5"/><path d="M8 12h6M8 16h3" stroke="#93aac0" stroke-width="1.4"/><circle cx="16" cy="16.5" r="2.5" fill="#fce9c2" stroke="#e6a85c" stroke-width="1.5"/><path d="M18 18.5l2.3 2.3" stroke="#e6a85c" stroke-width="1.7"/></svg>',
        tools: [
{
    toolName: "大文件分页查看工具",
    toolDesc: "流式读取并分页查看大文本或大表格文件，支持GB级文件、自定义分隔符、搜索定位。",
    link: "ch/048.Large_file_viewer.html"
},

{
    toolName: "GZ文件查看工具",
    toolDesc: "流式解压并分页查看.gz/.bgz压缩文本文件。",
    link: "ch/049.Gz_file_viewer.html"
},

{
    toolName: "GitHub镜像链接生成工具",
    toolDesc: "将GitHub文件链接转换为gh-proxy镜像节点链接与下载命令，方便在国内网络环境下使用。",
    link: "ch/050.GitHub_mirror.html"
}
        ]
    },
    {
        categoryName: "资源与下载",
        categoryIcon: '<svg viewBox="1.8 1.8 20.4 20.4" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M12 3v11" stroke="#72bce8" stroke-width="1.7"/><path d="M8 10l4 4 4-4" stroke="#ec8c98" stroke-width="1.7"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" stroke="#7dcb9e" stroke-width="1.7"/><path d="M18.5 4.5v3M17 6h3" stroke="#ec8c98" stroke-width="1.5"/></svg>',
        tools: [
{
    toolName: "脚本下载",
    toolDesc: "点击脚本名称或下载按钮即可获取脚本。",
    toolIcon: "images/999.png",
    link: "ch/999.Script_download.html"
},

{
    toolName: "常用链接",
    toolDesc: "收藏的生物信息学工具、数据库及资源。",
    toolIcon: "images/998.png",
    link: "ch/998.Links.html"
},

{
    toolName: "软件下载",
    toolDesc: "生物信息学常用软件下载或官方链接。",
    link: "ch/997.Software_download.html"
}
        ]
    }
];
