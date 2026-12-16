(function (global) {
    'use strict';

    const EX_WIDE =
        "Group\tGenes\tRange Start\tRange End\n" +
        "Cluster_01\tdnaA-gyrB=44620-50052|recA=54226-57021|rpoB-rpoA=59473-65275|groL-dnaK=66925-73872|clpP-atpA=75612-81170|eno-gapA-pgi=86707-94077|Break_01=94100-95800|fabD-accA=96065-102267\t44000\t103000\n" +
        "Cluster_02\tdnaA-gyrB=49663-53938|recA=53993-56338|rpoB-rpoA=57956-63238|groL-dnaK=65142-71808|clpP-atpA=73858-77885|eno-gapA-pgi=83338-93620|fabD-accA=95880-102267|ilvC-leuA=110449-105998\t49000\t111000\n" +
        "Cluster_03\trpoB-rpoA=53045-57156|groL-dnaK=58295-62739|clpP-atpA=64062-69269|eno-gapA-pgi=71174-77820\t52500\t78500\n" +
        "Cluster_04\tdnaA-gyrB=60118-67630|recA=69527-72068|rpoB-rpoA=73412-79276|groL-dnaK=80400-87039|clpP-atpA=89921-96940|eno-gapA-pgi=103637-114322|fabD-accA=116340-123400|ilvC-leuA=128120-125096\t59500\t129000\n" +
        "Cluster_05\tclpP-atpA=64464-72488|eno-gapA-pgi=74051-83816|fabD-accA=85458-93690|ilvC-leuA=97732-96109|hisG-trpB=98731-104466|purA=105623-108158\t64000\t109000\n" +
        "Cluster_06\trpoB-rpoA=69419-75328|groL-dnaK=76528-80666|clpP-atpA=83891-89660|eno-gapA-pgi=92205-101337|fabD-accA=104082-106445|ilvC-leuA=108675-112000\t69000\t113000\n" ;
    const EX_LONG =
        "Gene\tGroup\tStart\tEnd\tRange Start\tRange End\n" +
        "dnaA-gyrB\tCluster_01\t44620\t50052\t44000\t103000\n" +
        "recA\tCluster_01\t54226\t57021\t44000\t103000\n" +
        "rpoB-rpoA\tCluster_01\t59473\t65275\t44000\t103000\n" +
        "groL-dnaK\tCluster_01\t66925\t73872\t44000\t103000\n" +
        "clpP-atpA\tCluster_01\t75612\t81170\t44000\t103000\n" +
        "eno-gapA-pgi\tCluster_01\t86707\t94077\t44000\t103000\n" +
        "fabD-accA\tCluster_01\t96065\t102267\t44000\t103000\n" +
        "dnaA-gyrB\tCluster_02\t49663\t53938\t49000\t111000\n" +
        "recA\tCluster_02\t53993\t56338\t49000\t111000\n" +
        "rpoB-rpoA\tCluster_02\t57956\t63238\t49000\t111000\n" +
        "groL-dnaK\tCluster_02\t65142\t71808\t49000\t111000\n" +
        "clpP-atpA\tCluster_02\t73858\t77885\t49000\t111000\n" +
        "eno-gapA-pgi\tCluster_02\t83338\t93620\t49000\t111000\n" +
        "fabD-accA\tCluster_02\t95880\t102267\t49000\t111000\n" +
        "ilvC-leuA\tCluster_02\t110449\t105998\t49000\t111000\n" +
        "rpoB-rpoA\tCluster_03\t53045\t57156\t52500\t78500\n" +
        "groL-dnaK\tCluster_03\t58295\t62739\t52500\t78500\n" +
        "clpP-atpA\tCluster_03\t64062\t69269\t52500\t78500\n" +
        "eno-gapA-pgi\tCluster_03\t71174\t77820\t52500\t78500\n" +
        "dnaA-gyrB\tCluster_04\t60118\t67630\t59500\t129000\n" +
        "recA\tCluster_04\t69527\t72068\t59500\t129000\n" +
        "rpoB-rpoA\tCluster_04\t73412\t79276\t59500\t129000\n" +
        "groL-dnaK\tCluster_04\t80400\t87039\t59500\t129000\n" +
        "clpP-atpA\tCluster_04\t89921\t96940\t59500\t129000\n" +
        "eno-gapA-pgi\tCluster_04\t103637\t114322\t59500\t129000\n" +
        "fabD-accA\tCluster_04\t116340\t123400\t59500\t129000\n" +
        "ilvC-leuA\tCluster_04\t128120\t125096\t59500\t129000\n" +
        "clpP-atpA\tCluster_05\t64464\t72488\t64000\t109000\n" +
        "eno-gapA-pgi\tCluster_05\t74051\t83816\t64000\t109000\n" +
        "fabD-accA\tCluster_05\t85458\t93690\t64000\t109000\n" +
        "ilvC-leuA\tCluster_05\t97732\t96109\t64000\t109000\n" +
        "hisG-trpB\tCluster_05\t98731\t104466\t64000\t109000\n" +
        "purA\tCluster_05\t105623\t108158\t64000\t109000\n" +
        "rpoB-rpoA\tCluster_06\t69419\t75328\t69000\t113000\n" +
        "groL-dnaK\tCluster_06\t76528\t80666\t69000\t113000\n" +
        "clpP-atpA\tCluster_06\t83891\t89660\t69000\t113000\n" +
        "eno-gapA-pgi\tCluster_06\t92205\t101337\t69000\t113000\n" +
        "fabD-accA\tCluster_06\t104082\t106445\t69000\t113000\n" +
        "ilvC-leuA\tCluster_06\t108675\t112000\t69000\t113000\n" +
        "Break_01\tCluster_01\t94100\t95800\t44000\t103000\n" ;

    PlotExamples.set('037', { wide: EX_WIDE, long: EX_LONG });
})(window);
