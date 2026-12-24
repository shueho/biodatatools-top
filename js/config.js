const toolConfig = [
    {
        categoryName: "Sequence Processing",
        categoryIcon: '<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(.5 .5) scale(0.1796875)"><path fill="#70899f" fill-rule="evenodd" d="M84 5C78 12 75 18 75 26L75 33 69 33C50 35 33 52 33 70L33 75 27 75C9 75 -8 92 4 99C8 100 10 100 15 96L18 93 27 101C34 109 35 110 34 111C33 113 32 113 29 110C23 105 20 109 26 114C28 116 29 118 28 119C28 120 29 122 29 124C36 136 53 119 53 102L53 96 60 95C79 92 93 77 95 59L95 53 99 53C110 55 128 44 128 36C128 32 124 29 120 29C117 29 116 28 114 26C110 23 108 22 107 25C107 26 108 27 110 30C113 33 113 33 111 34C110 36 109 35 101 27L92 19 95 16C99 11 100 8 99 5C96 -2 90 -2 84 5M100 18C100 18 100 20 101 20C103 21 105 21 105 18C105 16 101 15 100 18M90 27C90 35 91 37 95 38C105 39 105 38 97 31C90 24 90 24 90 27M68 49C67 49 69 51 73 55C79 62 80 62 80 56C80 49 74 46 68 49M59 52C57 53 57 53 60 57C65 62 61 66 56 60C53 58 51 58 51 61C51 63 65 77 67 77C69 77 77 69 77 67C77 66 62 51 61 51C61 51 60 52 59 52M65 66C65 68 66 70 68 70C70 70 70 68 69 66C67 65 66 65 65 66M48 73C48 80 48 80 56 80L61 80 55 73L48 67 48 73M24 91C24 91 27 95 31 99C37 105 38 105 38 103C38 98 37 93 35 92C33 91 24 90 24 91M17 101C15 102 16 105 18 105C20 105 21 103 20 101C18 100 18 100 17 101"/><path fill="#8fd4f4" fill-rule="evenodd" d="M85 6C79 13 78 16 78 27C77 37 77 37 83 38L88 38 88 31C88 23 88 21 94 15C102 5 94 -3 85 6M82 54C82 71 65 86 51 82C28 76 15 76 6 85C-4 95 5 102 16 93C23 87 28 87 43 92C67 99 91 83 93 59C93 50 93 49 87 48L82 48 82 54"/><path fill="#f2a0ad" fill-rule="evenodd" d="M115 34C114 35 110 37 107 39L102 41 93 39C58 30 34 44 35 73L36 80 41 80L46 80 46 74C46 62 54 51 65 47C71 46 73 46 87 49C107 54 126 48 126 36C126 31 119 29 115 34M39 98C40 105 38 111 33 115C29 119 31 126 36 126C44 126 50 114 50 101C51 92 51 92 44 91L39 91 39 98"/></g></svg>',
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
}
        ]
    },
    {
        categoryName: "Codon & Stats",
        categoryIcon: '<svg viewBox="1 1 22 22" aria-hidden="true"><g fill="#eeb45f"><rect x="1.5" y="1.5" width="4.2" height="2"/><rect x="12.7" y="1.5" width="4.2" height="2"/><rect x="7.1" y="4.4" width="4.2" height="2"/><rect x="18.3" y="4.4" width="4.2" height="2"/><rect x="7.1" y="7.3" width="4.2" height="2"/><rect x="18.3" y="7.3" width="4.2" height="2"/><rect x="1.5" y="10.2" width="4.2" height="2"/><rect x="12.7" y="10.2" width="4.2" height="2"/><rect x="7.1" y="13.1" width="4.2" height="2"/><rect x="18.3" y="13.1" width="4.2" height="2"/></g><g fill="#72bce8"><rect x="7.1" y="1.5" width="4.2" height="2"/><rect x="18.3" y="1.5" width="4.2" height="2"/><rect x="1.5" y="4.4" width="4.2" height="2"/><rect x="12.7" y="4.4" width="4.2" height="2"/><rect x="1.5" y="7.3" width="4.2" height="2"/><rect x="12.7" y="7.3" width="4.2" height="2"/><rect x="7.1" y="10.2" width="4.2" height="2"/><rect x="18.3" y="10.2" width="4.2" height="2"/><rect x="1.5" y="13.1" width="4.2" height="2"/><rect x="12.7" y="13.1" width="4.2" height="2"/></g><g font-size="6.6" font-weight="700" text-anchor="middle"><text x="3.6" y="22.7" fill="#eeb45f">A</text><text x="9.2" y="22.7" fill="#72bce8">U</text><text x="14.8" y="22.7" fill="#eeb45f">G</text><text x="20.4" y="22.7" fill="#72bce8">C</text></g></svg>',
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
}
        ]
    },
    {
        categoryName: "Annotation & Structure",
        categoryIcon: '<svg viewBox="1 4.8 22 14.4" aria-hidden="true"><g fill="#ec8c98"><rect x="1.5" y="5.2" width="5" height="3.2"/><rect x="17.6" y="10.4" width="4.9" height="3.2"/><rect x="1.5" y="15.6" width="5" height="3.2"/><rect x="12.3" y="5.2" width="4.8" height="3.2"/><rect x="7" y="10.4" width="4.8" height="3.2"/><rect x="12.3" y="15.6" width="4.8" height="3.2"/></g><g fill="#66bfae"><rect x="7" y="5.2" width="4.8" height="3.2"/><rect x="17.6" y="5.2" width="4.9" height="3.2"/><rect x="12.3" y="10.4" width="4.8" height="3.2"/><rect x="1.5" y="10.4" width="5" height="3.2"/><rect x="17.6" y="15.6" width="4.9" height="3.2"/><rect x="7" y="15.6" width="4.8" height="3.2"/></g></svg>',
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

{
    toolName: "Motif (MEME/MAST) Result Parser",
    toolDesc: "Parse MEME/MAST output files and export information tables for drawing domain/motif diagrams or phylogenetic trees in the BioStatPlot module.",
    link: "en/040.Motif_parser.html"
},

{
    toolName: "Domain/Motif Position Info Merger",
    toolDesc: "Merge multiple annotation records of the same ID into one row, generating expressions (e.g. SP=1-25|TM=120-155|Kinase=200-420) that can be used for plotting with this toolkit.",
    link: "en/042.Domain_annotation_merger.html"
}
        ]
    },
    {
        categoryName: "Population Genomics",
        categoryIcon: '<svg viewBox="2.2 2.2 19.6 19.6" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M10.5 6.7L6.5 10.2M13.5 6.7l4 3.5M6.2 14.1l1.3 2.7M17.8 14.1l-1.3 2.7M10.7 19h2.6" stroke="#8ea8c0" stroke-width="1.3"/><circle cx="12" cy="5" r="2.4" fill="#ec8c98"/><circle cx="5" cy="12" r="2.4" fill="#72bce8"/><circle cx="19" cy="12" r="2.4" fill="#72bce8"/><circle cx="8.5" cy="19" r="2.4" fill="#7dcb9e"/><circle cx="15.5" cy="19" r="2.4" fill="#7dcb9e"/></svg>',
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
}
        ]
    },
    {
        categoryName: "Table & Matrix",
        categoryIcon: '<svg viewBox="2.4 2.4 19.2 19.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1.2" fill="#f6faff"/><path d="M4.2 3h15.6A1.2 1.2 0 0 1 21 4.2V8H3V4.2A1.2 1.2 0 0 1 4.2 3Z" fill="#8fc2eb"/><rect x="3" y="8" width="4.5" height="3.25" fill="#d9ecfb"/><rect x="12" y="8" width="4.5" height="3.25" fill="#fbf0d6"/><rect x="16.5" y="8" width="4.5" height="3.25" fill="#d9ecfb"/><rect x="7.5" y="11.25" width="4.5" height="3.25" fill="#fbf0d6"/><rect x="16.5" y="11.25" width="4.5" height="3.25" fill="#d9ecfb"/><rect x="3" y="14.5" width="4.5" height="3.25" fill="#fbf0d6"/><rect x="12" y="14.5" width="4.5" height="3.25" fill="#d9ecfb"/><path d="M7.5 8v13M12 8v13M16.5 8v13M3 11.25h18M3 14.5h18M3 17.75h18" stroke="#8fa9c1" stroke-width=".7"/><rect x="3" y="3" width="18" height="18" rx="1.2" fill="none" stroke="#8fa9c1" stroke-width="1.1"/></svg>',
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
    toolName: "Coordinate Format Converter",
    toolDesc: "Convert between Decimal Degrees and Degrees/Minutes/Seconds (DMS) formats for geographic coordinates.",
    link: "en/025.Geo_coordinate_converter.html"
},

{
    toolName: "Haversine Distance Matrix Generator",
    toolDesc: "Calculate great-circle distances (km) between geographic coordinates.",
    link: "en/028.Haversine_distance_matrix.html"
}
        ]
    },
    {
        categoryName: "tRNA Annotation",
        categoryIcon: '<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="translate(1.44 1.44) scale(.88)"><g fill="#72bce8" stroke="#72bce8" stroke-width="2.8" stroke-linejoin="round"><rect x="10.9" y="1.9" width="2.6" height="10.6" rx="1.3"/><rect x="12" y="8.3" width="8.4" height="4.8" rx="2.4"/><rect x="3.6" y="10.1" width="9" height="4.8" rx="2.4"/><rect x="10.8" y="12.2" width="2.5" height="9.2" rx="1.25"/><ellipse cx="12.05" cy="20.8" rx="2.15" ry="2"/><rect x="9.5" y="9.3" width="5.2" height="7" rx="2.6"/></g><g fill="#eff9ff"><rect x="10.9" y="1.9" width="2.6" height="10.6" rx="1.3"/><rect x="12" y="8.3" width="8.4" height="4.8" rx="2.4"/><rect x="3.6" y="10.1" width="9" height="4.8" rx="2.4"/><rect x="10.8" y="12.2" width="2.5" height="9.2" rx="1.25"/><ellipse cx="12.05" cy="20.8" rx="2.15" ry="2"/><rect x="9.5" y="9.3" width="5.2" height="7" rx="2.6"/></g><path d="M11.4 4.1h1.6M11.4 5.9h1.6M11.4 7.7h1.6M11.3 15.4h1.5M11.3 17h1.5" stroke="#7dcb9e" stroke-width="1.1" stroke-linecap="round"/><path d="M5.2 11.7v1.7M18.8 10v1.6" stroke="#ec8c98" stroke-width="1.3" stroke-linecap="round"/><path d="M10.85 20.95h.01M12 20.95h.01M13.15 20.95h.01" stroke="#ec8c98" stroke-width="1.15" stroke-linecap="round"/><circle cx="12.4" cy="12.3" r="1.15" fill="#ec8c98"/></g></svg>',
        tools: [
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
}
        ]
    },
    {
        categoryName: "Plotting & Statistics",
        categoryIcon: '<svg viewBox="2.6 2.5 18.8 18.8" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M4 4v16h16" stroke="#7e99b2" stroke-width="1.5"/><rect x="6.5" y="13" width="3" height="5" rx=".8" fill="#72bce8"/><rect x="11" y="10" width="3" height="8" rx="1" fill="#7dcb9e"/><rect x="15.5" y="14" width="3" height="4" rx=".8" fill="#72bce8"/><path d="M6.5 9l3.5-3 3 2 4-4" stroke="#e8ad55" stroke-width="1.7"/><g fill="#e8ad55"><circle cx="6.5" cy="9" r="1.1"/><circle cx="10" cy="6" r="1.1"/><circle cx="13" cy="8" r="1.1"/><circle cx="17" cy="4" r="1.1"/></g></svg>',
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
    toolName: "qPCR ΔΔCt Analysis Tool",
    toolDesc: "Calculate qPCR relative expression with the ΔΔCt method, choose the sample, gene, Ct and group columns, average technical replicates and report fold change.",
    link: "en/061.qPCR_ddct_analysis.html"
},

{
    toolName: "qPCR Standard Curve Analysis Tool",
    toolDesc: "Perform linear regression on qPCR standard curve data and calculate slope, intercept, R² and amplification efficiency.",
    link: "en/062.qPCR_standard_curve.html"
}
        ]
    },
    {
        categoryName: "Image Conversion",
        categoryIcon: '<svg viewBox="1.45 0.95 21.1 21.1" fill="none" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="6" width="8" height="11" rx="1.2" fill="#f0f9ff" stroke="#72bce8" stroke-width="1.4"/><circle cx="5" cy="9" r="1" fill="#ec8c98"/><path d="M3.5 15l2.2-2.1 1.6 1.4 1.2-1.1 1 1" stroke="#7dcb9e" stroke-width="1.4"/><rect x="13.5" y="6" width="8" height="11" rx="1.2" fill="#f0f9ff" stroke="#72bce8" stroke-width="1.4"/><circle cx="16" cy="9" r="1" fill="#ec8c98"/><path d="M14.5 15l2.2-2.1 1.6 1.4 1.2-1.1 1 1" stroke="#7dcb9e" stroke-width="1.4"/><path d="M10.7 8.3h2.6M11.9 7.1l1.4 1.2-1.4 1.2M13.3 15.7h-2.6M12.1 14.5l-1.4 1.2 1.4 1.2" stroke="#ec8c98" stroke-width="1.5"/></svg>',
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
    toolName: "Image Format Converter",
    toolDesc: "Batch convert between TIFF, PNG, JPG and WEBP. Supports SVG and PDF input, TIFF compression options, DPI settings and multi-page TIFF output.",
    link: "en/067.TIFF_converter.html"
},

{
    toolName: "SVG Batch Recolor Tool",
    toolDesc: "Extract all colors from an SVG, batch replace them, and preview changes in real time.",
    link: "en/047.SVG_recolor.html"
},

{
    toolName: "Image Color Picker & Palette Extractor",
    toolDesc: "Import a local image or image URL, pick colors directly on the image, or extract a palette of a chosen size by clustering, then export as R vector, Python list or separated text.",
    link: "en/063.Image_color_extractor.html"
}
        ]
    },
    {
        categoryName: "Bio Files & Data",
        categoryIcon: '<svg viewBox="2.3 1.6 20.8 20.8" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" fill="#f0f8ff" stroke="#72bce8" stroke-width="1.5"/><path d="M14 3v5h5" fill="#cfe6fa" stroke="#72bce8" stroke-width="1.5"/><path d="M8 12h6M8 16h3" stroke="#93aac0" stroke-width="1.4"/><circle cx="16" cy="16.5" r="2.5" fill="#fce9c2" stroke="#e6a85c" stroke-width="1.5"/><path d="M18 18.5l2.3 2.3" stroke="#e6a85c" stroke-width="1.7"/></svg>',
        tools: [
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
}
        ]
    },
    {
        categoryName: "Downloads & Links",
        categoryIcon: '<svg viewBox="1.8 1.8 20.4 20.4" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M12 3v11" stroke="#72bce8" stroke-width="1.7"/><path d="M8 10l4 4 4-4" stroke="#ec8c98" stroke-width="1.7"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" stroke="#7dcb9e" stroke-width="1.7"/><path d="M18.5 4.5v3M17 6h3" stroke="#ec8c98" stroke-width="1.5"/></svg>',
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
}
        ]
    }
];
