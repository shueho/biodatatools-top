(function (global) {
    'use strict';

    const EX_WIDE =
        'Protein\tLength\tDomains\n' +
        'Protein_1\t520\tSP=1-25|TM=120-155|Kinase=200-420\n' +
        'Protein_2\t480\tSP=1-22|TM=90-120|SH2=180-260|Kinase=280-450\n' +
        'Protein_3\t600\tSP=1-28|EGF=80-140|EGF=150-210|TM=380-420|Kinase=440-580\n' +
        'Protein_4\t350\tTM=50-85|SH3=120-180|SH2=200-280\n' +
        'Protein_5\t750\tSP=1-30|Ig=60-150|Ig=160-250|Ig=260-350|TM=500-540|Kinase=560-730';
    const EX_LONG =
        'Protein\tStart\tEnd\tName\tLength\n' +
        'Protein_1\t1\t25\tSP\t520\n' +
        'Protein_1\t120\t155\tTM\t520\n' +
        'Protein_1\t200\t420\tKinase\t520\n' +
        'Protein_2\t1\t22\tSP\t480\n' +
        'Protein_2\t90\t120\tTM\t480\n' +
        'Protein_2\t180\t260\tSH2\t480\n' +
        'Protein_2\t280\t450\tKinase\t480\n' +
        'Protein_3\t1\t28\tSP\t600\n' +
        'Protein_3\t80\t140\tEGF\t600\n' +
        'Protein_3\t150\t210\tEGF\t600\n' +
        'Protein_3\t380\t420\tTM\t600\n' +
        'Protein_3\t440\t580\tKinase\t600';

    PlotExamples.set('023', { wide: EX_WIDE, long: EX_LONG });
})(window);
