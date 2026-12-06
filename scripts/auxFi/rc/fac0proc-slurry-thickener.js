const rc = {


    // craftTime: 10s


    base: {},


    recipe: [],


};


runRecipeGeneration(rc, "lovec", "purifier", {
    amt: 20,
    time: 10.0 * 60.0,
    mode: "slurry",
});


exports.rc = rc;
