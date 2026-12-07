const rc = {


    // craftTime: 30s


    base: {
        baseCi: [
            "loveclab-liq0ore-water",
            0.2,
        ],

        baseCo: [
            "loveclab-liq0was-waste-water",
            0.2,
        ],
    },


    recipe: [


        /* <------------------------------ coking ------------------------------> */


        "COKING: coke; FROM: coal",
        {
            icon: "loveclab-item0chem-coal",
            category: "coking",
            tempReq: 900.0,

            bi: [
                "loveclab-item0chem-coal",
                120, 1.0,
            ],

            bo: [
                "loveclab-item0chem-coke",
                120, 0.75,
            ],
            co: [
                "loveclab-liq0chem-coal-tar",
                0.3,
                "loveclab-gas0was-coke-oven-gas",
                0.2,
            ],
        },


        "COKING: coke; FROM: anthracite",
        {
            icon: "loveclab-item0chem-anthracite",
            category: "coking",
            tempReq: 900.0,

            bi: [
                "loveclab-item0chem-anthracite",
                120, 1.0,
            ],

            bo: [
                "loveclab-item0chem-coke",
                120, 1.0,
            ],
            co: [
                "loveclab-liq0chem-coal-tar",
                0.15,
                "loveclab-gas0was-coke-oven-gas",
                0.2,
            ],
        },


        "COKING: semicoke; FROM: peat",
        {
            icon: "loveclab-item0chem-peat",
            category: "coking",
            lockedBy: [
                "projreind-dbct0tech-semicoke-processing",
            ],
            tempReq: 900.0,

            bi: [
                "loveclab-item0chem-peat",
                120, 1.0,
            ],

            bo: [
                "loveclab-item0chem-semicoke",
                120, 0.5,
            ],
            co: [
                "loveclab-liq0chem-coal-tar",
                0.3,
                "loveclab-gas0was-coke-oven-gas",
                0.2,
            ],
        },


        "COKING: semicoke; FROM: lignite",
        {
            icon: "loveclab-item0chem-lignite",
            category: "coking",
            lockedBy: [
                "projreind-dbct0tech-semicoke-processing",
            ],
            tempReq: 900.0,

            bi: [
                "loveclab-item0chem-lignite",
                120, 1.0,
            ],

            bo: [
                "loveclab-item0chem-semicoke",
                120, 0.75,
            ],
            co: [
                "loveclab-liq0chem-coal-tar",
                0.3,
                "loveclab-gas0was-coke-oven-gas",
                0.2,
            ],
        },


    ],


};


exports.rc = rc;
