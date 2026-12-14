(function (global) {
    'use strict';

    const EXAMPLE_RAW =
        'Car\tmpg\tdisp\thp\tdrat\twt\tqsec\n' +
        'Mazda RX4\t21.0\t160.0\t110\t3.90\t2.620\t16.46\n' +
        'Mazda RX4 Wag\t21.0\t160.0\t110\t3.90\t2.875\t17.02\n' +
        'Datsun 710\t22.8\t108.0\t93\t3.85\t2.320\t18.61\n' +
        'Hornet 4 Drive\t21.4\t258.0\t110\t3.08\t3.215\t19.44\n' +
        'Hornet Sportabout\t18.7\t360.0\t175\t3.15\t3.440\t17.02\n' +
        'Valiant\t18.1\t225.0\t105\t2.76\t3.460\t20.22\n' +
        'Duster 360\t14.3\t360.0\t245\t3.21\t3.570\t15.84\n' +
        'Merc 240D\t24.4\t146.7\t62\t3.69\t3.190\t20.00\n' +
        'Merc 230\t22.8\t140.8\t95\t3.92\t3.150\t22.90\n' +
        'Merc 280\t19.2\t167.6\t123\t3.92\t3.440\t18.30\n' +
        'Merc 280C\t17.8\t167.6\t123\t3.92\t3.440\t18.90\n' +
        'Merc 450SE\t16.4\t275.8\t180\t3.07\t4.070\t17.40\n' +
        'Merc 450SL\t17.3\t275.8\t180\t3.07\t3.730\t17.60\n' +
        'Merc 450SLC\t15.2\t275.8\t180\t3.07\t3.780\t18.00\n' +
        'Cadillac Fleetwood\t10.4\t472.0\t205\t2.93\t5.250\t17.98\n' +
        'Lincoln Continental\t10.4\t460.0\t215\t3.00\t5.424\t17.82\n' +
        'Chrysler Imperial\t14.7\t440.0\t230\t3.23\t5.345\t17.42\n' +
        'Fiat 128\t32.4\t78.7\t66\t4.08\t2.200\t19.47\n' +
        'Honda Civic\t30.4\t75.7\t52\t4.93\t1.615\t18.52\n' +
        'Toyota Corolla\t33.9\t71.1\t65\t4.22\t1.835\t19.90\n' +
        'Toyota Corona\t21.5\t120.1\t97\t3.70\t2.465\t20.01\n' +
        'Dodge Challenger\t15.5\t318.0\t150\t2.76\t3.520\t16.87\n' +
        'AMC Javelin\t15.2\t304.0\t150\t3.15\t3.435\t17.30\n' +
        'Camaro Z28\t13.3\t350.0\t245\t3.73\t3.840\t15.41\n' +
        'Pontiac Firebird\t19.2\t400.0\t175\t3.08\t3.845\t17.05\n' +
        'Fiat X1-9\t27.3\t79.0\t66\t4.08\t1.935\t18.90\n' +
        'Porsche 914-2\t26.0\t120.3\t91\t4.43\t2.140\t16.70\n' +
        'Lotus Europa\t30.4\t95.1\t113\t3.77\t1.513\t16.90\n' +
        'Ford Pantera L\t15.8\t351.0\t264\t4.22\t3.170\t14.50\n' +
        'Ferrari Dino\t19.7\t145.0\t175\t3.62\t2.770\t15.50\n' +
        'Maserati Bora\t15.0\t301.0\t335\t3.54\t3.570\t14.60\n' +
        'Volvo 142E\t21.4\t121.0\t109\t4.11\t2.780\t18.60';
    const EXAMPLE_MATRIX =
        '#\tmpg\tdisp\thp\tdrat\twt\tqsec\n' +
        'mpg\t1\t<0.001\t<0.001\t<0.001\t<0.001\t0.02\n' +
        'disp\t-0.85\t1\t<0.001\t<0.001\t<0.001\t0.01\n' +
        'hp\t-0.78\t0.79\t1\t0.01\t<0.001\t<0.001\n' +
        'drat\t0.68\t-0.71\t-0.45\t1\t<0.001\t0.62\n' +
        'wt\t-0.87\t0.89\t0.66\t-0.71\t1\t0.34\n' +
        'qsec\t0.42\t-0.43\t-0.71\t0.09\t-0.17\t1';

    PlotExamples.set('022', { raw: EXAMPLE_RAW, matrix: EXAMPLE_MATRIX });
})(window);
