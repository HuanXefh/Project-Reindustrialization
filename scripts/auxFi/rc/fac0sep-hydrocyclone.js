const rc = {


    // craftTime: 4s


    base: {
        baseCi: [
            "loveclab-liq0ore-water",
            0.15,
        ],
        baseAux: [
            "loveclab-aux0aux-liquid-mixing",
            0.01666667,
        ],

        baseCo: [
            "loveclab-liq0was-waste-slurry",
            0.15,
        ],
    },


    recipe: [


        "PURIFICATION: muddy water",
        {
            icon: "loveclab-liq0ore-muddy-water",
            category: "purification",

            ciBaseOverwrite: [
                "loveclab-liq0ore-muddy-water",
                0.2,
            ],
            auxBaseOverwrite: [],

            bo: [
                "loveclab-item0was-dust",
                24, 0.5,
                "loveclab-item0ore-bauxite",
                8, 0.125,
                "loveclab-item0ore-clay",
                8, 0.125,
            ],
            coBaseOverwrite: [
                "loveclab-liq0was-waste-slurry",
                0.2,
            ],

        },


    ],


};


runRecipeGeneration(rc, "lovec", "purifier", {
    amt: 24,
    pI: 0.5,
    mode: "i",
});


exports.rc = rc;
