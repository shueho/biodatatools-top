const toolCategories = [
    {
        zh: '专题分析绘图',
        en: 'Specialized Analysis Plots',
        subcategories: [
            {
                zh: '密码子偏好分析',
                en: 'Codon Usage Analysis',
                tools: [
                    { id: '033', zh: 'RSCU密码子堆叠图', en: 'RSCU Codon Stacked Plot' },
                    { id: '034', zh: 'ENC-Plot（有效密码子数图）', en: 'ENC-Plot (Effective Number of Codons)' }
                ]
            },
            {
                zh: '系统发育树',
                en: 'Phylogenetic Tree',
                tools: [
                    { id: 't001', zh: '进化树可视化', en: 'Phylogenetic Tree Visualization', ext: 'png' },
                    { id: 't002', zh: '进化树对比图（纠缠图）', en: 'Tree Comparison (Tanglegram Plot)' },
                    { id: 't003', zh: '环形进化树纠缠图', en: 'Circular Tanglegram (Tree Comparison)' },
                    { id: 't004', zh: '进化树元数据合并', en: 'Phylogenetic Tree Metadata Merge' }
                ]
            },
            {
                zh: '结构示意图',
                en: 'structural scheme',
                tools: [
                    { id: '023', zh: '结构域/基序示意图（无方向）', en: 'Structural Domain / Motif Diagram (No Direction)' },
                    { id: '037', zh: '基因簇示意图', en: 'Gene Cluster Diagram' },
                    { id: '026', zh: '序列Logo图', en: 'Sequence Logo', ext: 'jpg' },
                    { id: '031', zh: '多序列比对图', en: 'Multiple Sequence Alignment Plot', ext: 'jpg' },

                ]
            },
            {
                zh: '火山图',
                en: 'Volcano Plot',
                tools: [
                    { id: '024', zh: '火山图', en: 'Volcano Plot' },
                    { id: '028', zh: '火山图（按分组着色）', en: 'Volcano Plot (Grouped Coloring)' }
                ]
            }
        ]
    },

    {
        zh: '基础绘图',
        en: 'Basic Plots',
        subcategories: [
            {
                zh: '饼图',
                en: 'Pie Chart',
                tools: [
                    { id: '001', zh: '平面饼图/环形图', en: 'Flat Pie / Donut Chart' },
                    { id: '002', zh: '华夫饼图', en: 'Waffle Chart' },
                    { id: '003', zh: '雷达图', en: 'Radar Chart' },
                    { id: '004', zh: '花瓣图', en: 'Petal Chart' },
                    { id: '006', zh: '同心环图', en: 'Concentric Ring Chart' }
                ]
            },
            {
                zh: '柱状图',
                en: 'Bar Chart',
                tools: [
                    { id: '005', zh: '径向条形图', en: 'Radial Bar Chart' },
                    { id: '007', zh: '分组柱状图', en: 'Grouped Bar Chart' },
                    { id: '008', zh: '分类柱状图', en: 'Categorized Bar Chart' },
                    { id: '009', zh: '堆积柱状图（带误差棒）', en: 'Stacked Bar Chart (with Error Bars)' },
                    { id: '010', zh: '堆积柱状图（宽表/丰度表）', en: 'Stacked Bar Chart (Wide / Abundance Table)' },
                    { id: '011', zh: '显著性柱状图', en: 'Significance Bar Chart' },
                    { id: '016', zh: '直方图', en: 'Histogram' },
                    { id: '029', zh: '双向条形图', en: 'Bidirectional Bar Chart' },

                ]
            },
            {
                zh: '箱线图',
                en: 'Box Plot',
                tools: [
                    { id: '012', zh: '显著性箱线图', en: 'Significance Box Plot' },
                    { id: '013', zh: '显著性小提琴图', en: 'Significance Violin Plot' },
                    { id: '014', zh: '分裂小提琴图', en: 'Split Violin Plot' },
                    { id: '015', zh: '分面箱线图/小提琴图', en: 'Faceted Box / Violin Plot' },
                    { id: '035', zh: '云雨图', en: 'Raincloud Plot' },
                    { id: '036', zh: '峰峦图', en: 'Ridgeline Plot' },

                ]
            },

            {
                zh: '点图',
                en: 'Scatter Plot',
                tools: [
                    { id: '017', zh: '分组拟合散点图', en: 'Grouped Fit Scatter Plot' },
                    { id: '021', zh: '带误差棒的散点图', en: 'Scatter Plot with Error Bars' },
                    { id: '032', zh: '气泡矩阵图', en: 'Bubble Matrix Plot' },

                ]
            },
            {
                zh: '线图',
                en: 'Line Chart',
                tools: [
                    { id: '018', zh: '分组折线图', en: 'Grouped Line Chart' },
                    { id: '019', zh: '哑铃图', en: 'Dumbbell Chart' },
                    { id: '020', zh: '棒棒糖图', en: 'Lollipop Chart' },

                ]
            },

            {
                zh: '热图',
                en: 'Heatmap',
                tools: [
                    { id: '022', zh: '相关性热图', en: 'Correlation Heatmap' },
                    { id: '025', zh: '染色体定位与特征密度图', en: 'Chromosome Mapping & Feature Density', ext: 'jpg' },


                ]
            },
            {
                zh: '韦恩图',
                en: 'Venn Diagram',
                tools: [
                    { id: '027', zh: '椭圆韦恩图（1-5集合）', en: 'Ellipse Venn Diagram (1-5 Sets)'},
                    { id: '030', zh: 'UpSet图', en: 'UpSet Chart'},

                ]
            },
        ]
    },

    {
        zh: '基础统计',
        en: 'Basic Statistics',
        tools: [
            { id: 's001', zh: '统计量计算器', en: 'Statistics Calculator' },
            { id: 's002', zh: '标准曲线拟合', en: 'Standard Curve Fitting' }
        ]
    }
];