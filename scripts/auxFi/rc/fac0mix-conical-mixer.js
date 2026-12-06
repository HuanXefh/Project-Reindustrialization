const rc = {


    // craftTime: 2s


    base: {},


    recipe: [],


};


runRecipeGeneration(rc, "lovec", "mixer", {
    amt: 8,
    pO: 0.5,
    mode: "dust",
});


exports.rc = rc;
