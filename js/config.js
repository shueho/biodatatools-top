
const toolConfig = [
    {
        categoryName: "Sequence File Processing",
        categoryIcon: "🧬",
        tools: [
{
    toolName: "GenBank Feature Extractor",
    toolDesc: "Upload a GenBank file or paste GenBank text to extract sequences of genes, CDS, mRNA, introns, etc.",
    link: "en/001.Genbank_feat_extract.html"
},

{
    toolName: "DNA/RNA/Amino Acid Sequence Concatenation",
    toolDesc: "Clean and concatenate nucleic acid (DNA/RNA) and protein sequences.",
    toolIcon: "images/006.png",
    link: "en/006.Seq_concat.html"
},

{
    toolName: "Batch FASTA to AXT Conversion",
    toolDesc: "Convert aligned FASTA files or text into AXT pairwise alignment format.",
    toolIcon: "images/010.png",
    link: "en/010.Fasta_to_AXT.html"
},

{
    toolName: "FASTA File Append & Merge",
    toolDesc: "Merge multiple FASTA files into one, adding source filename prefix to each sequence ID.",
    toolIcon: "images/013.png",
    link: "en/013.Fasta_append_merge.html"
},

{
    toolName: "FASTA Rename by Order",
    toolDesc: "Import FASTA sequences, specify an ID prefix and digit width, then generate new IDs in order.",
    link: "en/014.Fasta_rename_by_order.html"
},

{
    toolName: "FASTA Sequence Cleaner",
    toolDesc: "Batch clean DNA/RNA/protein FASTA sequences, remove or replace non‑allowed characters.",
    toolIcon: "images/015.png",
    link: "en/015.Sequence_cleaner.html"
},

{
    toolName: "FASTA Sequence Extractor & Renamer",
    toolDesc: "Extract specified sequences from a FASTA file, with optional sequence ID renaming.",
    link: "en/018.Fasta_extract_rename.html"
},

{
    toolName: "FASTA Sequence Group Extraction",
    toolDesc: "Split a FASTA file into multiple smaller files based on a grouping table.",
    link: "en/027.Fasta_group_extract.html"
},

{
    toolName: "FASTA/Table Format Converter",
    toolDesc: "Automatically detects whether the input is FASTA or Table format, and converts between them with one click.",
    link: "en/041.FASTA_Table_converter.html"
},

{
    toolName: "FASTA Sequence Viewer & Extractor (Large Files)",
    toolDesc: "For viewing and sequence extraction from genome-scale FASTA files. Supports extracting gene or transcript sequences by ID from CDS, transcript, and other FASTA data; does not support splitting/exporting by chromosome, but supports preview.",
    link: "en/053.FASTA_view_extract.html"
},

{
    toolName: "Sequence Format Converter",
    toolDesc: "Convert between common biological sequence text formats.",
    link: "en/060.Sequence_format_converter.html"
},

        ]
    },
    {
        categoryName: "Codon Analysis",
        categoryIcon: "🧩",
        tools: [
{
    toolName: "Nucleotide to Amino Acid Translation",
    toolDesc: "Translate protein-coding gene sequences into amino acid sequences (supports degenerate/mixed codon translation).",
    toolIcon: "images/005.png",
    link: "en/005.CDS_translate.html"
},

{
    toolName: "RSCU Calculator (Relative Synonymous Codon Usage)",
    toolDesc: "Relative Synonymous Codon Usage (RSCU) calculation.",
    link: "en/002.RSCU.html"
},

{
    toolName: "CodonW Indices Online Calculator",
    toolDesc: "Calculate T3s, C3s, A3s, G3s, Nc, GC3s and GC based on CodonW source code.",
    toolIcon: "images/012.png",
    link: "en/012.CodonW_indices.html"
},

{
    toolName: "Codon Position Splitter",
    toolDesc: "Split multiple FASTA sequences into three codon position (1, 2, 3) sequences.",
    link: "en/033.Codon_position_split.html"
},

{
    toolName: "Codon Position Base Composition Statistics",
    toolDesc: "Calculate A/T/G/C base frequencies or counts at each of the three codon positions, with codon filtering support.",
    toolIcon: "images/011.png",
    link: "en/011.Codon_position_base_stats.html"
},
        ]
    },
    {
        categoryName: "Sequence Composition Stats",
        categoryIcon: "📊",
        tools: [
{
    toolName: "Base Composition Statistics",
    toolDesc: "Batch calculate base frequencies, GC/AT content and skew values for FASTA sequences.",
    toolIcon: "images/009.png",
    link: "en/009.Base_composition.html"
},

{
    toolName: "Group Statistics for Base/Amino Acid Usage",
    toolDesc: "Import FASTA sequences, set groups, then calculate the frequency or count of bases or amino acids by group.",
    link: "en/016.Group_freq_stat.html"
},

{
    toolName: "Variant Site Extractor",
    toolDesc: "Extract variable sites (columns with at least two different characters) from aligned FASTA sequences.",
    link: "en/034.Variant_site_extractor.html"
},

{
    toolName: "Expasy Protparam Batch Calculator (Protein Physicochemical Properties)",
    toolDesc: "Import protein/amino acid sequences and batch-calculate all parameters available from Expasy Protparam.",
    toolIcon: "images/007.png",
    link: "en/007.Protparam.html"
},

{
    toolName: "Transition/Transversion Calculation (Multiple Sequence Alignment FASTA)",
    toolDesc: "Calculate pairwise transitions, transversions, total differences, and the R ratio from aligned sequences, with support for count/frequency output.",
    link: "en/051.Transition_transversion_matrix.html"
},

{
    toolName: "FASTA Alignment to Single-Line Consensus (Per-Position Frequency)",
    toolDesc: "Import aligned FASTA sequences (DNA/RNA/protein), compute the per-position letter composition, and convert the alignment into a single annotated consensus sequence for sequence logo plotting or downstream analysis.",
    link: "en/055.Fasta_alignment_consensus.html"
},
        ]
    },
    {
        categoryName: "GFF Annotation Tools",
        categoryIcon: "🏷️",
        tools: [
{
    toolName: "GFF/GTF Attribute Trimmer",
    toolDesc: "Extract only the specified fields from the attribute column of a GFF/GTF file to reduce file size.",
    link: "en/043.GFF_simplify.html"
},

{
    toolName: "Gene Density Calculator",
    toolDesc: "Compute gene density from a GFF annotation file using a sliding-window approach.",
    link: "en/044.GFF_gene_density.html"
},

{
    toolName: "GFF Subset Extractor",
    toolDesc: "Extract a subset from a GFF file by chromosome and feature type, and export a trimmed GFF file.",
    link: "en/045.GFF_filter.html"
},

{
    toolName: "GFF Feature Sequence Extractor",
    toolDesc: "Extract feature sequences from a genome FASTA based on GFF annotations, supporting multi-segment concatenation, reverse complement for negative strand, and upstream/downstream extension.",
    link: "en/052.GFF_feature_extract.html"
},

{
    toolName: "GFF Attribute Expander",
    toolDesc: "Expand the GFF attribute column into separate columns while keeping the first 8 columns unchanged. Select feature types and attribute fields freely, with configurable missing-value filling and TSV/CSV export.",
    link: "en/054.GFF_attribute_expand.html"
},
        ]
    },
    {
        categoryName: "Population Genetics & Haplotype",
        categoryIcon: "🕸️",
        tools: [
{
    toolName: "DnaSP Sequence Group Generator",
    toolDesc: "Quickly generate TaxSet statements for sequence grouping in DnaSP, reducing the manual effort of grouping.",
    link: "en/017.TaxSet_generator.html"
},

{
    toolName: "PopART Import File Generator",
    toolDesc: "Extract haplotype sequences and population haplotype frequency matrices from Arlequin output files (XML or plain text) and generate NEXUS format files for constructing haplotype networks in PopART.",
    link: "en/019.PopART_nexus_generator.html"
},

{
    toolName: "SAMOVA Map Preview",
    toolDesc: "Upload or paste the SAMOVA-generated HTML file or source code to preview sampling site grouping.",
    link: "en/020.Samova_geo_map.html"
},

{
    toolName: "ARP & HAP Merger Tool",
    toolDesc: "Merge DnaSP-generated ARP and HAP files into a single ARP file for import into SAMOVA.",
    link: "en/021.Arp_hap_merger.html"
},

{
    toolName: "Phylogenetic Tree Tip Label Renaming",
    toolDesc: "Import a Newick/NEXUS tree file, batch-rename leaf labels (tips), and export in the selected format.",
    link: "en/056.Tree_tip_rename.html"
},
        ]
    },
    {
        categoryName: "Taxonomy & Abundance Tables",
        categoryIcon: "🦠",
        tools: [
{
    toolName: "Species Abundance Table Taxonomy Parser",
    toolDesc: "Split classification strings in abundance tables (e.g., d__Bacteria;k__Bacteria;p__Proteobacteria;...) into Domain, Kingdom, Phylum, Class, Order, Family, Genus, and Species. Aggregate by a selected rank, supports relative abundance calculation and missing-rank imputation.",
    link: "en/035.Taxonomy_abundance_parser.html"
},

{
    toolName: "Abundance Table Filtering & Preprocessing",
    toolDesc: "Filter and preprocess ASV/OTU/species/gene abundance tables by prevalence threshold and relative abundance threshold.",
    link: "en/039.Abundance_table_filter.html"
},

{
    toolName: "Taxonomy Format Converter",
    toolDesc: "Convert between single-column taxonomy strings (d__Bacteria;p__Proteobacteria;...) and multi-column rank tables (Domain, Kingdom, Phylum...).",
    link: "en/038.Taxonomy_format_converter.html"
},
        ]
    },
    {
        categoryName: "Table & Matrix Utilities",
        categoryIcon: "📋",
        tools: [
{
    toolName: "Wide/Long Table Reshaper",
    toolDesc: "Flexibly convert table data between wide format (multiple columns) and long format (variable-value pairs).",
    link: "en/022.Wide_long_table_reshaping.html"
},

{
    toolName: "Triangular Matrix Merge & Split Tool",
    toolDesc: "Split a full square matrix into lower‑left and upper‑right triangular matrices, or merge two triangular matrices into a full square matrix.",
    link: "en/023.Triangular_matrix_tool.html"
},

{
    toolName: "Triangular Matrix Reordering Tool",
    toolDesc: "Import a lower triangular matrix, reorder rows/columns or subset, generate new lower triangular matrix and long-format data.",
    link: "en/024.Triangular_matrix_reorder.html"
},

{
    toolName: "Long List to Lower Triangular Matrix",
    toolDesc: "Convert three-column data (Item1-Item2-Value) into a lower triangular matrix with order adjustment and subset selection.",
    link: "en/026.Long_to_triangular.html"
},

{
    toolName: "Table Merge Tool",
    toolDesc: "Supports left merge, right merge, inner merge, outer merge, and horizontal stack.",
    link: "en/030.Table_merge_tool.html"
},

{
    toolName: "Table Column Explode",
    toolDesc: "Split separated values in a column into multiple rows, keeping other columns. Supports any separator (semicolon, comma, space, slash, etc.).",
    link: "en/031.Table_column_explode.html"
},


{
    toolName: "Matrix Standardization Tool",
    toolDesc: "Import a matrix, perform row/column standardization, and calculate relative values.",
    link: "en/032.Matrix_standardization.html"
},

{
    toolName: "Motif (MEME/MAST) Result Parser",
    toolDesc: "Parse MEME/MAST output files and export information tables for drawing domain/motif diagrams or phylogenetic trees in the BioStatPlot module.",
    link: "en/040.Motif_parser.html"
},

{
    toolName: "Domain/Motif Position Info Merger",
    toolDesc: "Merge multiple annotation records of the same ID into one row, generating expressions (e.g. SP=1-25|TM=120-155|Kinase=200-420) that can be used for plotting with this toolkit.",
    link: "en/042.Domain_annotation_merger.html"
},
        ]
    },
    {
        categoryName: "Geo Coordinates & Distance",
        categoryIcon: "🌐",
        tools: [
{
    toolName: "Coordinate Format Converter",
    toolDesc: "Convert between Decimal Degrees and Degrees/Minutes/Seconds (DMS) formats for geographic coordinates.",
    link: "en/025.Geo_coordinate_converter.html"
},

{
    toolName: "Haversine Distance Matrix Generator",
    toolDesc: "Calculate great-circle distances (km) between geographic coordinates.",
    link: "en/028.Haversine_distance_matrix.html"
},
        ]
    },
    {
        categoryName: "Plotting & Statistical Analysis",
        categoryIcon: "📈",
        tools: [
{
    toolName: "RSCU Bar Plot Generator",
    toolDesc: "Generate RSCU bar plots for single sequence, multiple genes, or multiple species.",
    link: "en/003.RSCU_plot.html"
},

{
    toolName: "Gene Arrangement Visualization (Gene Rearrangement Map)",
    toolDesc: "Visualize gene order and rearrangements with support for distinguishing positive/negative strands and non-coding regions.",
    toolIcon: "images/008.png",
    link: "en/008.Visualize_gene_arrangement.html"
},

{
    toolName: "Gephi Legend Generator",
    toolDesc: "Extract node colors from Gephi network SVG and generate a custom legend.",
    link: "en/036.Gephi_legend_generator.html"
},

{
    toolName: "Online ARWEN tRNA Gene Prediction",
    toolDesc: "Run ARWEN v1.2.3 locally in your browser to detect metazoan mitochondrial tRNA genes from FASTA sequences.",
    link: "en/064.Online_ARWEN.html"
},
{
    toolName: "Online ARAGORN tRNA/tmRNA Gene Prediction",
    toolDesc: "Run ARAGORN v1.2.41 locally in your browser to detect tRNA and tmRNA genes from FASTA sequences.",
    link: "en/065.Online_ARAGORN.html"
},
{
    toolName: "ARWEN/ARAGORN tRNA Secondary Structure Extraction",
    toolDesc: "Extract tRNA secondary structures from ARWEN or ARAGORN output to facilitate downstream plotting.",
    link: "en/029.ARWEN_trna_extract.html"
},

{
    toolName: "tRNA Secondary Structure Beautifier",
    toolDesc: "Enhance tRNA secondary structure diagrams exported from MITOS or ViennaRNA RNAplot.",
    toolIcon: "images/004.png",
    link: "en/004.Trna_structure_beautifier.html"
},
{
    toolName: "Online RNAplot and Beautifier",
    toolDesc: "Draw tRNA secondary structure diagrams directly from a sequence and its structure string, then export the original SVG or a beautified mosaic with anticodon labels.",
    link: "en/057.RNAplot_trna_structure.html"
},
{
    toolName: "tRNAscan-SE SS Parser",
    toolDesc: "Parse a tRNAscan-SE .ss file into a four-column table (name, sequence, structure, anticodon_start) ready for the RNAplot drawing tool.",
    link: "en/058.tRNAscan_ss_parser.html"
},
{
    toolName: "tRNAscan-SE Figure Extractor and Mosaic",
    toolDesc: "Pull the tRNA structure SVG, type and anticodon out of saved tRNAscan-SE result pages, label every figure with its gene name and assemble a mosaic; download single figures or the whole mosaic.",
    link: "en/059.tRNAscan_svg_extractor.html"
},

{
    toolName: "qPCR ΔΔCt Analysis Tool",
    toolDesc: "Calculate qPCR relative expression with the ΔΔCt method, choose the sample, gene, Ct and group columns, average technical replicates and report fold change.",
    link: "en/061.qPCR_ddct_analysis.html"
},
{
    toolName: "qPCR Standard Curve Analysis Tool",
    toolDesc: "Perform linear regression on qPCR standard curve data and calculate slope, intercept, R² and amplification efficiency.",
    link: "en/062.qPCR_standard_curve.html"
},
        ]
    },
    {
        categoryName: "General Utilities",
        categoryIcon: "🛠️",
        tools: [
{
    toolName: "SVG Merger Tool",
    toolDesc: "Merge multiple SVG files into one large image. Supports adjusting order, items per row, spacing and scaling.",
    link: "en/037.SVG_merger.html"
},

{
    toolName: "SVG Format Converter",
    toolDesc: "Convert SVG vector graphics to PNG, JPG, WEBP, PDF and other formats with custom size and resolution.",
    link: "en/046.SVG_converter.html"
},

{
    toolName: "PDF Format Converter",
    toolDesc: "Convert PDF pages to PNG, JPG or SVG with custom resolution, size and background; SVG supports built-in bitmap mode and PDFium vector script mode.",
    link: "en/066.PDF_converter.html"
},

{
    toolName: "SVG Batch Recolor Tool",
    toolDesc: "Extract all colors from an SVG, batch replace them, and preview changes in real time.",
    link: "en/047.SVG_recolor.html"
},

{
    toolName: "Large File Viewer",
    toolDesc: "Stream and paginate large text or tabular files. Supports GB-scale files, custom delimiters, and search.",
    link: "en/048.Large_file_viewer.html"
},

{
    toolName: "GZ File Viewer",
    toolDesc: "Stream-decompress and paginate through .gz / .bgz compressed text files.",
    link: "en/049.Gz_file_viewer.html"
},

{
    toolName: "GitHub Mirror Link Generator",
    toolDesc: "Convert GitHub file links into gh-proxy mirror node links and download commands, making them easier to use in mainland China's network environment.",
    link: "en/050.GitHub_mirror.html"
},
{
    toolName: "Image Color Picker & Palette Extractor",
    toolDesc: "Import a local image or image URL, pick colors directly on the image, or extract a palette of a chosen size by clustering, then export as R vector, Python list or separated text.",
    link: "en/063.Image_color_extractor.html"
},
        ]
    },
    {
        categoryName: "Downloads & Resources",
        categoryIcon: "📦",
        tools: [
{
    toolName: "Script Download",
    toolDesc: "Click the script name or download button to get the script.",
    toolIcon: "images/999.png",
    link: "en/999.Script_download.html"
},

{
    toolName: "Useful Links",
    toolDesc: "Curated collection of bioinformatics tools, databases and resources.",
    toolIcon: "images/998.png",
    link: "en/998.Links.html"
},

{
    toolName: "Software Download",
    toolDesc: "Downloads and official links for commonly used bioinformatics software.",
    link: "en/997.Software_download.html"
},

        ]
    }
];

