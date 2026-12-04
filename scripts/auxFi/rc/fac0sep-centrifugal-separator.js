const rc = {


    // craftTime: 5s


    base: {},


    recipe: [],


};


runRecipeGeneration(rc, "lovec", "filter", {
    amt: 5,
    time: 5.0 * 60.0,
    mode: "centrifugal",
});


exports.rc = rc;
