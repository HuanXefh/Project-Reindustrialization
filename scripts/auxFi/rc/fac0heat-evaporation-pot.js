const rc = {


    // craftTime: 10s


    base: {},


    recipe: [],


};


runRecipeGeneration(rc, "lovec", "heater", {
    amt: 20,
    time: 10.0 * 60.0,
    mode: "concentration",
});
runRecipeGeneration(rc, "lovec", "evaporator", {
    amt: 10,
    time: 10.0 * 60.0,
});


exports.rc = rc;
