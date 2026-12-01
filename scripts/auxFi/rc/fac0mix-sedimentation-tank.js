const rc = {


    // craftTime: 5s


    base: {},


    recipe: [],


};


runRecipeGeneration(rc, "lovec", "mixer", {
    amt: 5,
    time: 5.0 * 60.0,
    mode: "sedimentation",
});


exports.rc = rc;
