
const toolConfig = [
    {
        categoryName: "序列文件处理",
        categoryIcon: "🧬",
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
},

        ]
    },
    {
        categoryName: "密码子分析",
        categoryIcon: "🧩",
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
        ]
    },
    {
        categoryName: "序列组成统计",
        categoryIcon: "📊",
        tools: [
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
},
        ]
    },
    {
        categoryName: "GFF注释工具",
        categoryIcon: "🏷️",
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
        ]
    },
    {
        categoryName: "群体遗传与单倍型",
        categoryIcon: "🕸️",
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
        ]
    },
    {
        categoryName: "物种分类与丰度",
        categoryIcon: "🦠",
        tools: [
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
},
        ]
    },
    {
        categoryName: "表格与矩阵处理",
        categoryIcon: "📋",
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
    toolName: "Motif（MEME/MAST）结果解析器",
    toolDesc: "解析MEME/MAST输出文件并导出信息表格，便于在本工具集的BioStatPlot模块绘制结构域/基序示意图或进化树。",
    link: "ch/040.Motif_parser.html"
},

{
    toolName: "结构域/基序位置信息合并工具",
    toolDesc: "将长表格中同一ID的多条注释记录合并为一行，生成可用于本工具集绘图的表达式（如SP=1-25|TM=120-155|Kinase=200-420）。",
    link: "ch/042.Domain_annotation_merger.html"
},
        ]
    },
    {
        categoryName: "经纬度与距离",
        categoryIcon: "🌐",
        tools: [
{
    toolName: "经纬度格式互转工具",
    toolDesc: "经纬度格式转换工具，支持度分秒(DMS)与十进制之间的相互转换。",
    link: "ch/025.Geo_coordinate_converter.html"
},

{
    toolName: "Haversine距离矩阵生成器",
    toolDesc: "根据坐标点的经纬度，计算两两点位之间的大圆距离（单位：km）。",
    link: "ch/028.Haversine_distance_matrix.html"
},
        ]
    },
    {
        categoryName: "绘图与统计分析",
        categoryIcon: "📈",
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
},
        ]
    },
    {
        categoryName: "通用工具",
        categoryIcon: "🛠️",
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
    toolName: "SVG批量改色工具",
    toolDesc: "提取SVG中的所有颜色，批量替换并实时预览。",
    link: "ch/047.SVG_recolor.html"
},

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
},
{
    toolName: "图片取色与配色提取工具",
    toolDesc: "导入本地图片或图片网址，在图上点选取色，或按指定颜色数量自动聚类提取配色，可导出R向量、Python列表等格式。",
    link: "ch/063.Image_color_extractor.html"
},
        ]
    },
    {
        categoryName: "下载与资源",
        categoryIcon: "📦",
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
},


        ]
    }
];

