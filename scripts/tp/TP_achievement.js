/*
  ================================================================================
  Section: Definition
  ================================================================================
*/


    if(!Vars.headless) MDL_event.onLoad(() => {


        /* <------------------------------ gimmick ------------------------------> */


        new CLS_achievement(
            "projreind", "trees-dont-talk",
            new TextureRegionDrawable(Core.atlas.find("loveclab-sta-hidden-well")),
            BOX_trigger.treeHide,
            function(unit) {
                if(unit === Vars.player.unit()) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "carried-on",
            new TextureRegionDrawable(Core.atlas.find("lovec-icon-take-loot")),
            BOX_trigger.lootTake,
            function(unit, item, amt) {
                if(unit === Vars.player.unit()) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "two-in-one",
            new TextureRegionDrawable(Core.atlas.find("projreind-dis0aux-filter-gate-full")),
            BOX_trigger.invertSelection,
        );


        new CLS_achievement(
            "projreind", "wet-foot",
            new TextureRegionDrawable(Core.atlas.find("projreind-icon-big-wet-foot")),
            BOX_trigger.wetStepOnCable,
        );


        new CLS_achievement(
            "projreind", "master-of-wiring",
            new TextureRegionDrawable(Core.atlas.find("projreind-bliq0cond-steel-liquid-pipe-full")),
            BOX_trigger.poweredMetalPipe,
        );


        new CLS_achievement(
            "projreind", "yakitori",
            new TextureRegionDrawable(Core.atlas.find("projreind-pow0trans-copper-wire-relay")),
            BOX_trigger.wireTouch,
            function(b, unit) {
                if(unit === Vars.player.unit()) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "what-are-you-burning",
            new TextureRegionDrawable(Core.atlas.find("projreind-dis0aux-item-incinerator-full")),
            BOX_trigger.incineratorExplosion,
        );


        new CLS_achievement(
            "projreind", "no-smoking",
            new TextureRegionDrawable(Core.atlas.find("lovec-icon-fuel")),
            BOX_trigger.buildingFireExplosion,
        );


        new CLS_achievement(
            "projreind", "the-ground-is-shaking",
            new TextureRegionDrawable(Core.atlas.find("projreind-min0drl-boulder-class-impact-drill-full")),
            BOX_trigger.impactWavePlayerDeath,
        );


        new CLS_achievement(
            "projreind", "cyber-dizziness",
            new TextureRegionDrawable(Core.atlas.find("projreind-pow0tor-brass-cogwheel")),
            BOX_trigger.cogwheelUnitSpin,
            function(b, unit) {
                if(unit === Vars.player.unit()) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "boiler-bomb",
            new TextureRegionDrawable(Core.atlas.find("projreind-pow0boil-primitive-boiler-full")),
            BOX_trigger.boilerExplosion,
            function(b) {
                if(Vars.state.isCampaign()) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "physics-is-gone",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0bio-log")),
            BOX_trigger.lootDrown,
            function(loot) {
                if(SLCCheck.checkPosVisible(loot.x, loot.y, 8.0) && loot.item().name === "loveclab-item0bio-log") this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "milk-in-the-sewer",
            new TextureRegionDrawable(Core.atlas.find("deep-water")),
            BOX_trigger.lootDrown,
            function(loot) {
                if(SLCCheck.checkPosVisible(loot.x, loot.y, 8.0) && loot.stack.amount >= 1000) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "thats-not-remote",
            new TextureRegionDrawable(Core.atlas.find("projreind-dis0aux-remote-core-unloader-full")),
            BOX_trigger.remoteCoreUnloaderNearCore,
        );


        /* <------------------------------ production ------------------------------> */


        function checkItem(b, item, itemName) {
            return !Vars.net.client() && Vars.state.isCampaign() && b.team === Vars.state.rules.defaultTeam && item.name === itemName;
        };


        new CLS_achievement(
            "projreind", "ingot-mining-is-gone",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0ore-native-copper")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-copper")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "bronze-age",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-tin-bronze")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-tin-bronze")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "acquire-hardware",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-steel")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-steel")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "the-factory-is-growing",
            new TextureRegionDrawable(Core.atlas.find("projreind-dis0arm-primitive-item-arm-ui")),
            BOX_trigger.contentUnlock,
            function(ct) {
                if(
                    !Vars.net.client() && Vars.state.isCampaign()
                        && fetchContent("projreind-dis0arm-primitive-item-arm").unlocked
                        && fetchContent("projreind-dis0arm-primitive-long-item-arm").unlocked
                        && fetchContent("projreind-dis0arm-heavy-item-arm").unlocked
                ) {
                    this.complete();
                };
            },
        );


        new CLS_achievement(
            "projreind", "science-power",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0misc-generic-tech-point-t1")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0misc-generic-tech-point-t1")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "shock-resistant",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-mangalloy")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-mangalloy")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "better-than-anthracite",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-coke")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-coke")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "too-many-bricks",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0buil-brick-silica")),
            BOX_trigger.contentUnlock,
            function(ct) {
                if(
                    !Vars.net.client() && Vars.state.isCampaign()
                        && fetchContent("loveclab-item0buil-brick-clay").unlocked
                        && fetchContent("loveclab-item0buil-brick-magnesia").unlocked
                        && fetchContent("loveclab-item0buil-brick-mullite").unlocked
                        && fetchContent("loveclab-item0buil-brick-high-alumina").unlocked
                        && fetchContent("loveclab-item0buil-brick-silica").unlocked
                ) {
                    this.complete();
                };
            },
        );


        new CLS_achievement(
            "projreind", "insulator",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-rubber")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-rubber")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "no-lungs",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-asbestos-wool")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-asbestos-wool")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "concrete-wasteland",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0buil-cement")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0buil-cement")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "summer-is-coming",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0buil-refractory-cement")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0buil-refractory-cement")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "my-little-kiln",
            new TextureRegionDrawable(Core.atlas.find("projreind-fac0furn-bricked-blast-furnace-full")),
            BOX_trigger.constructionComplete,
            function(b) {
                if(!Vars.net.client() && Vars.state.isCampaign() && b.team === Vars.state.rules.defaultTeam && b.block.name === "projreind-fac0furn-bricked-blast-furnace") this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "you-gotta-wait",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-stainless-steel")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-stainless-steel")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "final-form-of-copper",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-cupronickel")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-cupronickel")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "pure-sand",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-silica-sand")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-silica-sand")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "fragile-product",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0buil-glass")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0buil-glass")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "chemistry-time",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-brine-proof-steel")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-brine-proof-steel")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "seasoning-of-life",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-sodium-chloride")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-sodium-chloride")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "basic-knowledge",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0chem-sodium-hydroxide")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0chem-sodium-hydroxide")) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "prelude-to-war",
            new TextureRegionDrawable(Core.atlas.find("loveclab-item0misc-black-powder")),
            BOX_trigger.itemProduce,
            function(b, item, amt) {
                if(checkItem(b, item, "loveclab-item0misc-black-powder")) this.complete();
            },
        );


        /* <------------------------------ special ------------------------------> */


        new CLS_achievement(
            "projreind", "pat-pat",
            new TextureRegionDrawable(Core.atlas.find("projreind-dbct0tech-advanced-logistics")),
            BOX_trigger.itemArmHeal,
        );


        new CLS_achievement(
            "projreind", "it-spins",
            new TextureRegionDrawable(Core.atlas.find("projreind-pow0tor-manual-crank-full")),
            BOX_trigger.itemArmSpinCrank,
        );


        new CLS_achievement(
            "projreind", "fire-in-the-hole",
            new TextureRegionDrawable(Core.atlas.find("lovec-icon-fire-in-the-hole")),
            BOX_trigger.unitDestroy,
            function(unit) {
                if(unit === Vars.player.unit() && Core.settings.getBool("lovec-misc-fire-in-the-hole", false)) this.complete();
            },
        );


        new CLS_achievement(
            "projreind", "as-you-wish",
            new TextureRegionDrawable(Core.atlas.find("lovec-icon-ohno")),
            BOX_trigger.secretCodeCrash,
        );


    });
