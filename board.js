// module aliases
var Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Composites = Matter.Composites,
    Composite = Matter.Composite,
    Events = Matter.Events;

// create an engine
var engine = Engine.create();
world = engine.world;

// create a renderer
var render = Render.create({
    element: document.getElementById('field'),
    engine: engine,
    options: {
        width: 400,
        height: 800,
        wireframes: false,
        background: 'linear-gradient(#111144, #331144)',
    }
});

var ground, ceiling, wall1, wall2;
var pegs, pegs2, pegs3, pegs4, pegs5, funnelL, funnelR, funnel2L, funnel2R, funnel3L, funnel3R, funnel4L, funnel4R, funnel5L, funnel5R, funnel6L, funnel6R, upgradedPegs;

var orbImageWidths = {};

function getOrbScale(radius, texture, category) {
    const defaultWidth = 256;
    const width = orbImageWidths[texture] || defaultWidth;
    
    // Target ratios relative to radius:
    // ball: scale 0.025 * radius * 64 = 1.6 * radius
    // diamond: scale 0.052 * 506 (current width) = 26.312. (15 radius -> 1.754 * radius)
    // weather: scale 0.425 * 64 (current width) = 27.2. (15 radius -> 1.812 * radius)
    let targetRatio = 1.6;
    if (category === 'diamond') targetRatio = 1.754;
    else if (category === 'weather' || category === 'energy') targetRatio = 1.812;
    
    const targetWidthOnScreen = targetRatio * radius;

    if (!orbImageWidths[texture]) {
        const img = new Image();
        img.src = texture;
        img.onload = () => {
            orbImageWidths[texture] = img.width;
            // Retroactively update existing orbs in the world
            const bodies = Composite.allBodies(engine.world);
            for (const body of bodies) {
                if (body.render && body.render.sprite && body.render.sprite.texture === texture) {
                    const newScale = targetWidthOnScreen / img.width;
                    body.render.sprite.xScale = newScale;
                    body.render.sprite.yScale = newScale;
                }
            }
        };
    }
    
    return targetWidthOnScreen / width;
}

function buildBoard() {
    // Save current orbs
    let currentBodies = Composite.allBodies(engine.world);
    let savedOrbs = currentBodies.filter(b => b.category === 'ball' || b.category === 'diamond' || b.category === 'weather');
    Composite.clear(engine.world, false);

    var ground = Bodies.rectangle(200, 825, 410, 60, { isStatic: true });
    var ceiling = Bodies.rectangle(200, -10, 410, 60, { isStatic: true });
    var wall1 = Bodies.rectangle(410, 400, 60, 800, { isStatic: true });
    var wall2 = Bodies.rectangle(-10, 400, 60, 800, { isStatic: true });
    
    let boardElements = [ground, ceiling, wall1, wall2];
    funnelL = Bodies.rectangle(320, 140, 200, 15, { isStatic: true, angle: -Math.PI / 4 });
    funnelR = Bodies.rectangle(80, 140, 200, 15, { isStatic: true, angle: Math.PI / 4 });
    if (getSTUpAmt("BST-3") > 1 && game.boostTimes[3] >= 20) {
        funnelL = Bodies.rectangle(370, 110, 40, 15, { isStatic: true, angle: -Math.PI / 4 });
        funnelR = Bodies.rectangle(30, 110, 40, 15, { isStatic: true, angle: Math.PI / 4 });
    }
    pegs3 = Composites.stack(60, 775, 4, 1, 66, 80, (x, y) => Bodies.circle(x, y, 10.5, { isStatic: true, render: { fillStyle: '#6a6a6aff' }  })); 

    if (game.tiers == 0) { // Board 1
        let rows = game.boostTimes[3] >= 20 ? 4 : 6;
        if (getSTUpAmt("BST-3") > 1 && game.boostTimes[3] >= 20) {
            rows = 1
        }
        if (game.tiers == 0) n = 12
        if (game.tiers == 3) n = 10.5
        pegs = Composites.stack(10, 220, 5, rows, 66, 80, (x, y) => Bodies.circle(x, y, n, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
        pegs2 = Composites.stack(54, 167, 4, rows, 66, 80, (x, y) => Bodies.circle(x, y, n, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
        boardElements.push(pegs, pegs2, pegs3);
    } else if (game.tiers == 1) {
        // Board 2
        deflectorBall = Bodies.circle(200, 267, 25, { 
            isStatic: true, 
            restitution: 1.2, 
            render: { fillStyle: '#8e8e8eff' } 
        });
        let rows = 4
        if (getSTUpAmt("BST-3") > 1 && game.boostTimes[3] >= 20) {
            rows = 1
        }
        pegs4 = Composites.stack(10, 325, 5, rows, 66, 100, (x, y) => Bodies.circle(x, y, 12, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
        pegs5 = Composites.stack(54, 385, 5, rows, 66, 100, (x, y) => Bodies.circle(x, y, 12, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
        
        if (game.boostTimes[3] <= 20) {
            boardElements.push(funnelL, funnelR);
        }
        boardElements.push(pegs4, pegs5, deflectorBall);
    } else if (game.tiers == 2) {
        // Board 3
        funnel2L = Bodies.rectangle(40, 300, 125, 15, { isStatic: true, angle: Math.PI / 3 });
        funnel2R = Bodies.rectangle(175, 300, 125, 15, { isStatic: true, angle: -Math.PI / 3 });
        funnel3L = Bodies.rectangle(230, 300, 125, 15, { isStatic: true, angle: Math.PI / 3 });
        funnel3R = Bodies.rectangle(360, 300, 125, 15, { isStatic: true, angle: -Math.PI / 3 });
        funnel4L = Bodies.rectangle(80, 450, 200, 20, { isStatic: true, angle: Math.PI / 4 });
        funnel4R = Bodies.rectangle(320, 450, 200, 20, { isStatic: true, angle: -Math.PI / 4 });
        funnel5L = Bodies.rectangle(40, 625, 125, 15, { isStatic: true, angle: Math.PI / 3 });
        funnel5R = Bodies.rectangle(175, 625, 125, 15, { isStatic: true, angle: -Math.PI / 3 });
        funnel6L = Bodies.rectangle(230, 625, 125, 15, { isStatic: true, angle: Math.PI / 3 });
        funnel6R = Bodies.rectangle(360, 625, 125, 15, { isStatic: true, angle: -Math.PI / 3 });
        
        boardElements.push(funnelL, funnelR);
        if (game.boostTimes[3] <= 20) {
            boardElements.push(funnel3L, funnel3R, funnel4L, funnel4R);
        }
        if (!(getSTUpAmt("BST-3") > 1 && game.boostTimes[3] >= 20)) {
            boardElements.push(funnel2L, funnel2R, funnel6L, funnel6R)
        }
        boardElements.push(funnel5L, funnel5R, funnel6R);
    } else if (game.tiers == 3) {
        deflectorBall = Bodies.circle(200, 350, 25, { 
            isStatic: true, 
            restitution: 1.33, 
            render: { fillStyle: '#8e8e8eff' } 
        });
        innerL = Bodies.rectangle(66, 400, 175, 15, { isStatic: true, angle: -Math.PI / 2 });
        innerR = Bodies.rectangle(334, 400, 175, 15, { isStatic: true, angle: Math.PI / 2 });
        borderL = Bodies.rectangle(44, 495, 40, 15, { isStatic: true, angle: 0 });
        borderR = Bodies.rectangle(356, 495, 40, 15, { isStatic: true, angle: 0 });
        // if: game.tiers == 3, y val > 350-500 AND (x val >= 345 OR x val <= 55): x5 Multiplier.
        let n = 2
        if (game.boostTimes[3] >= 20) {
            if (getSTUpAmt("BST-3") > 1) {
                n = 0
            }
        }
        pegs2 = Composites.stack(140, 465, 2, 1, 66, 100, (x, y) => Bodies.circle(x, y, 10.5, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
        pegs4 = Composites.stack(50, 585, 4, 2, 66, 100, (x, y) => Bodies.circle(x, y, 10.5, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
        pegs5 = Composites.stack(15, 525, 5, n, 66, 100, (x, y) => Bodies.circle(x, y, 10.5, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
        
        boardElements.push(funnelL, funnelR, deflectorBall, borderL, borderR, pegs3, pegs5);
        if (game.boostTimes[3] <= 20) {
            boardElements.push(pegs4)
        }
        if (getSTUpAmt("BST-3") <= 1) {
            boardElements.push(pegs2)
        } else if (game.boostTimes[3] <= 20) {
            boardElements.push(pegs2)
        }
        boardElements.push(innerL, innerR);
    } else if (game.tiers == 4) { 
        let rows = 4
        let columns = 4
        if (game.boostTimes[3] >= 20) {
            columns = 3
        }
        n = 11.5
        if (getSTUpAmt("BST-3") > 1 && game.boostTimes[3] >= 20) {
            columns = 2
            pegs = Composites.stack(81, 218, columns+1, rows, 66, 174, (x, y) => Bodies.circle(x, y, n, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
            pegs2 = Composites.stack(118, 150, columns, rows, 70, 167, (x, y) => Bodies.circle(x, y, n, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
            pegs4 = Composites.stack(137, 276, columns, rows, 63, 174, (x, y) => Bodies.circle(x, y, n, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
        } else {
            pegs = Composites.stack(15, 218, columns+1, rows, 66, 174, (x, y) => Bodies.circle(x, y, n, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
            pegs2 = Composites.stack(48, 150, columns, rows, 70, 167, (x, y) => Bodies.circle(x, y, n, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
            pegs4 = Composites.stack(74, 276, columns, rows, 63, 174, (x, y) => Bodies.circle(x, y, n, { isStatic: true, render: { fillStyle: '#6a6a6aff' } }));
        }
        boardElements.push(pegs, pegs2, pegs3, pegs4);
    }
    const finalElements = boardElements.filter(item => item != null);
    Composite.add(engine.world, finalElements);
    
    if (savedOrbs.length > 0) {
        Composite.add(engine.world, savedOrbs);
    }
    syncOrbCounts();
}
buildBoard();

// run the renderer
Render.run(render);

const criticalEffectCanvas = document.createElement("canvas");
criticalEffectCanvas.width = 400;
criticalEffectCanvas.height = 800;
criticalEffectCanvas.setAttribute("aria-hidden", "true");
Object.assign(criticalEffectCanvas.style, {
    position: "absolute",
    inset: "0",
    width: "400px",
    height: "800px",
    pointerEvents: "none",
    zIndex: "4"
});
document.getElementById("field").appendChild(criticalEffectCanvas);
const criticalEffectContext = criticalEffectCanvas.getContext("2d");
const criticalParticles = [];
const criticalBursts = [];
const criticalLabels = [];
let criticalEffectFrame = null;

function triggerCriticalDropEffect(x, y, rewardLabel) {
    const centerX = Math.max(16, Math.min(384, x));
    const centerY = Math.max(16, Math.min(784, y));
    const palette = ["#ff394d", "#ff6b4a", "#ffc857", "#fff1bb"];
    for (let i = 0; i < 26; i++) {
        const angle = (Math.PI * 2 * i / 26) + (Math.random() - 0.5) * 0.25;
        const speed = 1.4 + Math.random() * 4.2;
        const life = 34 + Math.floor(Math.random() * 22);
        criticalParticles.push({
            x: centerX, y: centerY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.1,
            size: 2 + Math.random() * 3,
            life, maxLife: life,
            color: palette[Math.floor(Math.random() * palette.length)]
        });
    }
    criticalBursts.push({ x: centerX, y: centerY, radius: 4, life: 24 });
    criticalLabels.push({ x: centerX, y: centerY - 14, life: 52, text: `CRITICAL · 5x ${rewardLabel}` });
    if (criticalEffectFrame === null) criticalEffectFrame = requestAnimationFrame(drawCriticalDropEffects);
}

function drawCriticalDropEffects() {
    const ctx = criticalEffectContext;
    ctx.clearRect(0, 0, 400, 800);
    for (let i = criticalParticles.length - 1; i >= 0; i--) {
        const p = criticalParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.vx *= 0.985;
        p.life--;
        if (p.life <= 0) {
            criticalParticles.splice(i, 1);
            continue;
        }
        ctx.globalAlpha = p.life / p.maxLife;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
    }
    for (let i = criticalBursts.length - 1; i >= 0; i--) {
        const burst = criticalBursts[i];
        burst.radius += 2.6;
        burst.life--;
        if (burst.life <= 0) {
            criticalBursts.splice(i, 1);
            continue;
        }
        ctx.globalAlpha = burst.life / 24;
        ctx.strokeStyle = "#ffb84a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(burst.x, burst.y, burst.radius, 0, Math.PI * 2);
        ctx.stroke();
    }
    for (let i = criticalLabels.length - 1; i >= 0; i--) {
        const label = criticalLabels[i];
        label.y -= 0.45;
        label.life--;
        if (label.life <= 0) {
            criticalLabels.splice(i, 1);
            continue;
        }
        ctx.globalAlpha = Math.min(1, label.life / 12);
        ctx.font = "bold 15px sans-serif";
        ctx.textAlign = "center";
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#51151b";
        ctx.fillStyle = "#fff0b1";
        ctx.strokeText(label.text, label.x, label.y);
        ctx.fillText(label.text, label.x, label.y);
    }
    ctx.globalAlpha = 1;
    if (criticalParticles.length || criticalBursts.length || criticalLabels.length) {
        criticalEffectFrame = requestAnimationFrame(drawCriticalDropEffects);
    } else {
        ctx.clearRect(0, 0, 400, 800);
        criticalEffectFrame = null;
    }
}

// create runner
var runner = Runner.create({ fps: 60 });

// run the engine
Runner.run(runner, engine);

function createBox() {
    var box = Bodies.rectangle(200, 200, 80, 80);
    Composite.add(engine.world, [box]);
}

function createOrb(spawner) {
    let spawnPool = "normal";
    if (spawner >= 5) {
        if (currentOrbsSuper < game.superSpawnCap) spawnPool = "super";
        else if (currentOrbs >= game.spawnCap) return;
    } else if (currentOrbs >= game.spawnCap) return;
    if (Math.random() < game.diamondChance * game.weatherGainMult.diamondChance) {
        if (game.mechanicsUnlocked >= 5 && Math.random() < game.weatherChance) createWeather(spawnPool);
        else createDiamond(spawnPool);
        return;
    }
    let chosenRarity = getRarity(spawner);
    if (game.highestRarity < chosenRarity) {
        game.highestRarity = chosenRarity;
        game.newraritylog[game.highestRarity] = formatTime(game.timePlayed);
        updateRarityList();
    }
    game.ttlOrbSpawn = game.ttlOrbSpawn.add(1);
    
    let variant = null;
    if (getSTUpAmt("SPW-3") > 0) {
        let mn4Level = getSTUpAmt("MN-4");
        let rand = Math.random();
        
        if (mn4Level >= 4 && rand < 0.0015) {
            variant = "rainbow";
        } else if (rand < ((mn4Level*0.005)+0.01)) {
            variant = "glowing";
        } else if (rand < ((0.01 * mn4Level) + 0.1)) {
            variant = "shiny";
        }
    }

    var circle = Bodies.circle(Math.random() * 300 + 50, 30, raritySizes[chosenRarity - 1], { 
        category: 'ball', 
        rarity: chosenRarity, 
        variant: variant,
        spawnPool: spawnPool,
        restitution: 0.9, 
        frictionStatic: 0,

        render: {
            sprite: {
                texture: "img/ball" + chosenRarity + ".png",
                xScale: getOrbScale(raritySizes[chosenRarity - 1], "img/ball" + chosenRarity + ".png", 'ball'),
                yScale: getOrbScale(raritySizes[chosenRarity - 1], "img/ball" + chosenRarity + ".png", 'ball'),
            }
        }
    });
    Composite.add(engine.world, [circle]);
    syncOrbCounts();
}

function countOrbs(spawnPool = "normal") {
    var bodies = Composite.allBodies(engine.world);
    var count = 0;
    for (var i = 0; i < bodies.length; i++) {
        if ((bodies[i].category === 'ball' || bodies[i].category === 'diamond' || bodies[i].category === 'weather') && (bodies[i].spawnPool || "normal") === spawnPool) {
            count++;
        }
    }
    return count;
}

function syncOrbCounts() {
    currentOrbs = countOrbs("normal");
    currentOrbsSuper = countOrbs("super");
}

function canSpawnInPool(spawnPool) {
    return spawnPool === "super" ? currentOrbsSuper < game.superSpawnCap : currentOrbs < game.spawnCap;
}

function createDiamond(spawnPool = "normal") {
    if (!canSpawnInPool(spawnPool)) return;
    let variant = null;
    if (getSTUpAmt("SPW-3") > 0) {
        let mn4Level = getSTUpAmt("MN-4");
        let rand = Math.random();
        
        if (mn4Level >= 4 && rand < 0.0015) {
            variant = "rainbow";
        } else if (rand < ((mn4Level*0.005)+0.01)) {
            variant = "glowing";
        } else if (rand < ((0.01 * mn4Level) + 0.1)) {
            variant = "shiny";
        }
    }
    var circle = Bodies.circle(Math.random() * 300 + 50, 30, 15, { category: 'diamond', spawnPool: spawnPool, restitution: 0.6, variant: variant, render: {
        sprite: {
            texture: "img/diamond.png",
            xScale: getOrbScale(15, "img/diamond.png", 'diamond'),
            yScale: getOrbScale(15, "img/diamond.png", 'diamond'),
        }
    }});
    Composite.add(engine.world, [circle]);
    syncOrbCounts();
}
function createWeather(spawnPool = "normal") {
    if (!canSpawnInPool(spawnPool)) return;
    let variant = null;
    if (getSTUpAmt("SPW-3") > 0) {
        let mn4Level = getSTUpAmt("MN-4");
        let rand = Math.random();
        
        if (mn4Level >= 4 && rand < 0.0015) {
            variant = "rainbow";
        } else if (rand < ((mn4Level*0.005)+0.01)) {
            variant = "glowing";
        } else if (rand < ((0.01 * mn4Level) + 0.1)) {
            variant = "shiny";
        }
    }
    var circle = Bodies.circle(Math.random() * 300 + 50, 30, 15, { category: 'weather', spawnPool: spawnPool, restitution: 0.7, variant: variant, render: {
        sprite: {
            texture: "img/weather.png",
            xScale: getOrbScale(15, "img/weather.png", 'weather'),
            yScale: getOrbScale(15, "img/weather.png", 'weather'),
        }
    }});
    Composite.add(engine.world, [circle]);
    syncOrbCounts();
}

function checkCollisions() {
    var bodies = Composite.allBodies(engine.world);
    for (var i = 0; i < bodies.length; i++) {
        let disappear = false;
        if (bodies[i].position.y > 775) disappear = true
        if (game.tiers == 3) {
            if (bodies[i].position.x <= 55 && bodies[i].position.y >= 450 && bodies[i].position.y <= 500) disappear = true
            if (bodies[i].position.x >= 345 && bodies[i].position.y >= 450 && bodies[i].position.y <= 500) disappear = true
        }
        let slotMultiplier = 1;
        if (game.tiers < 1) {
            if (bodies[i].position.x < 66) {slotMultiplier = 2;}
            else if (bodies[i].position.x > 155 && bodies[i].position.x < 244) {slotMultiplier = 1.5;}
            else if (bodies[i].position.x > 333) {slotMultiplier = 2;}
        } else if (game.tiers < 2) {
            if (bodies[i].position.x > 155 && bodies[i].position.x < 244) {slotMultiplier = 5;}     
        } else if (game.tiers < 3) {
            slotMultiplier = 2;
        } else if (game.tiers < 3) {
            if (bodies[i].position.x <= 56 && bodies[i].position.y >= 450 && bodies[i].position.y <= 505) {slotMultiplier = 10;}
            if (bodies[i].position.x >= 344 && bodies[i].position.y >= 450 && bodies[i].position.y <= 505) {slotMultiplier = 10;}
            else if (bodies[i].position.x < 66) {slotMultiplier = 2.25;}
            else if (bodies[i].position.x > 155 && bodies[i].position.x < 244) {slotMultiplier = 2;}
            else if (bodies[i].position.x > 333) {slotMultiplier = 2.25;}
            else {slotMultiplier = 1.75;}
        } else {
            if (bodies[i].position.x < 66) {slotMultiplier = 4;}
            else if (bodies[i].position.x > 155 && bodies[i].position.x < 244) {slotMultiplier = 2.25;}
            else if (bodies[i].position.x > 333) {slotMultiplier = 4;}
            else {slotMultiplier = 3;}
        }
        let variantMult = 1;
        if (bodies[i].variant === "shiny") variantMult = 2;
        else if (bodies[i].variant === "glowing") variantMult = 5;
        else if (bodies[i].variant === "rainbow") variantMult = 50;
        if (bodies[i].category === 'ball' && disappear) {
            if (bodies[i]._collected) continue;
            bodies[i]._collected = true;
            Composite.remove(engine.world, bodies[i]);
            let moneyGain = new Decimal(rarityValues[bodies[i].rarity - 1])
                .times(game.moneyMultiplier).times(game.ropMoneyMultiplier).times(game.weatherMoney)
                .times(game.weatherMult[1] * game.weatherGainMult.money * slotMultiplier * variantMult * (game.boostTimes[0] ? 2 : 1));
            if (game.mechanicsUnlocked >= 3) {
                moneyGain = moneyGain.times(1.06**game.highestRarity)
            }
            if (game.tiers >= 1) {
                moneyGain = moneyGain.times(1.05 ** getSTUpAmt("MN-1"))
            }
            const isCriticalDrop = Math.random() < CRITICAL_DROP_CHANCE;
            if (isCriticalDrop) {
                moneyGain = moneyGain.times(5);
                triggerCriticalDropEffect(bodies[i].position.x, bodies[i].position.y, "MONEY");
            }
            const rarityIndex = bodies[i].rarity - 1;
            const previousCount = game.orbsObtained[rarityIndex];
            const nextCount = previousCount.add(game.weatherGainMult.obtained);
            game.ropValue = game.ropValue.div(previousCount.add(1)).times(nextCount.add(1));
            game.orbsObtained[rarityIndex] = nextCount;
            game.money = game.money.add(moneyGain);
            game.totalMoney = game.totalMoney.add(moneyGain);
            if (bodies[i].variant == null) {
                bodies[i].variant = "regular"
            }
            bodies[i].variant = bodies[i].variant.charAt(0).toUpperCase() + bodies[i].variant.slice(1).toLowerCase();
            if (moneyGain.gt(game.mostValuableOrb["value"])) {
                game.mostValuableOrb = {value: moneyGain, variant: bodies[i].variant, slotMulti: slotMultiplier, rarity: bodies[i].rarity, critical: isCriticalDrop}
            }
            if (game.tiers >= 2 && Math.random() < 0.1) {
                awardAutomationPoints(bodies[i].rarity);
            }
            updateText()
            updateVisuals()
            syncOrbCounts();
        }
        else if (bodies[i].category === 'diamond' && disappear) {
            if (bodies[i]._collected) continue;
            bodies[i]._collected = true;
            Composite.remove(engine.world, bodies[i]);
            let mult = 1
            if (game.difficulty === "baby") {
                mult = 2
            }
            if (game.difficulty === "extreme") {
                mult = 0.5
            }
            mult *= getRebirthDiamondMultiplier(game.rebirths)
            let diamondGain;
            if (game.tiers >= 3) {
                diamondGain = (10 * mult * variantMult * slotMultiplier * 1+((15*game.tiers)/100)) * game.weatherMult[2] * game.weatherGainMult.diamonds
            } else {
                diamondGain = (10 * mult * variantMult * 1+((15*game.tiers)/100)) * game.weatherMult[2] * game.weatherGainMult.diamonds
            };
            const isCriticalDrop = Math.random() < CRITICAL_DROP_CHANCE;
            if (isCriticalDrop) {
                diamondGain *= 5;
                triggerCriticalDropEffect(bodies[i].position.x, bodies[i].position.y, "DIAMONDS");
            }
            game.diamonds += diamondGain;
            game.totalDiamonds += diamondGain;
            updateText()
            updateVisuals()
            syncOrbCounts();
        }
        else if (bodies[i].category === 'weather' && disappear) {
            if (bodies[i]._collected) continue;
            bodies[i]._collected = true;
            Composite.remove(engine.world, bodies[i]);
            const weatherPointsBefore = game.weatherpts;
            if (game.tiers >= 3) {
                game.weatherpts += 0.5*variantMult*slotMultiplier*game.weatherGainMult.weatherPoints
            } else {
                game.weatherpts += variantMult*game.weatherGainMult.weatherPoints
            };
            game.weatherpts += variantMult*game.weatherGainMult.weatherPoints;
            const isCriticalDrop = Math.random() < CRITICAL_DROP_CHANCE;
            if (isCriticalDrop) {
                game.weatherpts += (game.weatherpts - weatherPointsBefore) * 4;
                triggerCriticalDropEffect(bodies[i].position.x, bodies[i].position.y, "WEATHER POINTS");
            }
            updateText()
            updateVisuals()
            syncOrbCounts();
        }
    }
}

setInterval(checkCollisions, 30);

function duplicateOrbs() {
    var bodies = Composite.allBodies(engine.world);
    for (var i = 0; i < bodies.length; i++) {
        const spawnPool = bodies[i].spawnPool || "normal";
        if (!canSpawnInPool(spawnPool)) continue;
        if (bodies[i].category === 'ball') {
            let chosenRarity = bodies[i].rarity;
            let variant = bodies[i].variant;
            var circle = Bodies.circle(bodies[i].position.x, bodies[i].position.y, raritySizes[chosenRarity - 1], { 
                category: 'ball', 
                rarity: chosenRarity, 
                variant: variant,
                spawnPool: spawnPool,
                restitution: 0.9, 
                render: {
                    sprite: {
                        texture: "img/ball" + chosenRarity + ".png",
                        xScale: getOrbScale(raritySizes[chosenRarity - 1], "img/ball" + chosenRarity + ".png", 'ball'),
                        yScale: getOrbScale(raritySizes[chosenRarity - 1], "img/ball" + chosenRarity + ".png", 'ball'),
                    }
                }
            });
            Composite.add(engine.world, [circle]);
            syncOrbCounts();
        }
        else if (bodies[i].category === 'diamond') {
            var circle = Bodies.circle(bodies[i].position.x, bodies[i].position.y, 15, { 
                category: 'diamond', 
                spawnPool: spawnPool,
                restitution: 0.6, 
                variant: bodies[i].variant,
                render: {
                sprite: {
                    texture: "img/diamond.png",
                    xScale: getOrbScale(15, "img/diamond.png", 'diamond'),
                    yScale: getOrbScale(15, "img/diamond.png", 'diamond'),
                }
            }});
            Composite.add(engine.world, [circle]);
            syncOrbCounts();
        }
        else if (bodies[i].category === 'weather') {
            var circle = Bodies.circle(bodies[i].position.x, bodies[i].position.y, 15, { 
                category: 'weather', 
                spawnPool: spawnPool,
                restitution: 0.7, 
                variant: bodies[i].variant,
                render: {
                sprite: {
                    texture: "img/weather.png",
                    xScale: getOrbScale(15, "img/weather.png", 'weather'),
                    yScale: getOrbScale(15, "img/weather.png", 'weather'),
                }
            }});
            Composite.add(engine.world, [circle]);
            syncOrbCounts();
        }
    }
}

function deleteAllOrbs() {
    var bodies = Composite.allBodies(engine.world);
    for (var i = 0; i < bodies.length; i++) {
        if (bodies[i].category === 'ball' || bodies[i].category === 'diamond' || bodies[i].category === 'weather') {
            Composite.remove(engine.world, bodies[i]);
        }
    }
    syncOrbCounts();
}

Events.on(render, 'afterRender', function() {
    var context = render.context,
        bodies = Composite.allBodies(engine.world);

    for (var i = 0; i < bodies.length; i++) {
        var body = bodies[i];

        if (body.variant) {
            context.save();
            context.translate(body.position.x, body.position.y);
            context.rotate(body.angle);
            
            context.beginPath();
            let radius = (body.category === 'diamond' || body.category === 'weather' ? 15 : raritySizes[body.rarity - 1]) + 2;
            context.arc(0, 0, radius, 0, 2 * Math.PI);
            
            if (body.variant === "shiny") {
                let gradient = context.createRadialGradient(0, 0, radius * 0.5, 0, 0, radius * 1.5);
                gradient.addColorStop(0, "rgba(255, 255, 255, 0.33)");
                gradient.addColorStop(0.2, "rgba(255, 255, 150, 0.16)");
                gradient.addColorStop(1, "rgba(255, 255, 200, 0)");
                
                context.fillStyle = gradient;
                context.globalCompositeOperation = 'lighter';
                context.beginPath();
                context.arc(0, 0, radius * 2, 0, 2 * Math.PI);
                context.fill();
                context.fillStyle = "white";
                context.globalCompositeOperation = 'source-over';
            } else if (body.variant === "glowing") {
                let pulse = Math.sin(Date.now() / 300) * 5;
                context.globalCompositeOperation = 'lighter';
                
                context.shadowBlur = 25 + pulse;
                context.shadowColor = "rgba(0, 100, 255, 1)";
                context.strokeStyle = "rgba(0, 150, 255, 0.8)";
                context.lineWidth = 4;
                context.stroke();
                
                context.beginPath();
                context.arc(0, 0, radius + 5 + pulse, 0, 2 * Math.PI);
                context.strokeStyle = "rgba(0, 150, 255, 0.5)";
                context.lineWidth = 2;
                context.stroke();
                
                context.globalCompositeOperation = 'source-over';
            } else if (body.variant === "rainbow") {
                let hue = (Date.now() / 5) % 360;
                context.globalCompositeOperation =  'lighter';
                
                let innerGrad = context.createRadialGradient(0, 0, 0, 0, 0, radius);
                innerGrad.addColorStop(0, `hsla(${hue}, 100%, 80%, 0.5)`);
                innerGrad.addColorStop(0.5, `hsla(${(hue + 120) % 360}, 100%, 60%, 0.3)`);
                innerGrad.addColorStop(1, `hsla(${(hue + 240) % 360}, 100%, 50%, 0.1)`);
                context.fillStyle = innerGrad;
                context.beginPath();
                context.arc(0, 0, radius, 0, Math.PI * 2);
                context.fill();

                let outerGrad = context.createRadialGradient(0, 0, radius, 0, 0, radius * 2.5);
                outerGrad.addColorStop(0, `hsla(${hue}, 100%, 60%, 0.4)`);
                outerGrad.addColorStop(0.5, `hsla(${(hue + 180) % 360}, 100%, 50%, 0.2)`);
                outerGrad.addColorStop(1, "transparent");
                context.fillStyle = outerGrad;
                context.beginPath();
                context.arc(0, 0, radius * 2.5, 0, Math.PI * 2);
                context.fill();
            }
            
            context.restore();
        }
    }
});


// prevent ball being stuck
let lastPos = new Map();
Events.on(engine, "afterUpdate", () => {
    const bodies = Composite.allBodies(engine.world);
    for (const body of bodies) {
        if (body.category !== 'ball' && body.category !== 'diamond' && body.category !== 'weather') continue;
        const prev = lastPos.get(body.id);
        if (prev) {
            const dx = body.position.x - prev.x;
            const dy = body.position.y - prev.y;
            if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05 && body.speed < 0.1) {
                Matter.Sleeping.set(body, false);
                Matter.Body.applyForce(body, body.position, {
                    x: (Math.random() - 0.5) * 0.00002,
                    y: -0.00002
                });
            }
        }
        lastPos.set(body.id, {
            x: body.position.x,
            y: body.position.y
        });
    }
});
