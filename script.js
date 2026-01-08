/**
 * RPG ENGINE- HIGH ORDER FUNCTIONS MINI GAME
 */
// ----1. THE FORGE (HOF: RETURNS A FUNCTION) --
const createStance=(multiplier)=> {
    return (basePower)=> basePower * multiplier;
}

// Deals 30 damage points
const berserkerStance = createStance(3);
// Deals -20 Damage
const holyStance = createStance(-2);
// Deals 5 damage
const stealthStance = createStance(0.5)


// ----2. HERO STATE (HOF: closure / state management)===
// This "remembers" the level variable inside its own private scope
const createHero =  (name)=>{
    let level =1;
    return () =>{
        level++;
        return level
    }
}
const levelUp = createHero("Knight")

// ---3 THE DATA ---
let monsters = [
    {name: "Slime", hp: 20},
    {name: "Goblin", hp: 50},
    {name: "Thembisa Mermaid", hp: 150},
]

// --4. THE UI UPDATER
// Simple functions to sync our JS data wiyh the HTML tags
const updateUI =(totalHP, message)=>{
    document.getElementById("monster-hp").innerText=`Total Enemy HP: ${totalHP}`;
    document.getElementById("game-message").innerText=message;
}

// Modify UI to perform turn to use our UI update
const performTurn=(stanceCallback, messageText)=>{
    const basePower = 10;
    // .Map: Transform the data
    monsters= monsters.map(m=>{
        const change = stanceCallback(basePower);
        return{...m, hp: Math.max(0, m.hp - change)}
    })
    // 2nd HOF REDUCE: Calculate the state
    const currentTotalHP= monsters.reduce((sum, m)=> sum + m.hp, 0);

    //3. UI CALLBACK: Update the screen
    if (currentTotalHP<=0) {
        updateUI(0, "🏆 Victory! You sent the mermaid back to Limpopo")
        
    }
    console.table(monsters)
}
    // FINALLY LET'S WIRE THE KEYBOARD
    window.addEventListener('keydown', (event)=>{
        const key = event.key.toLowerCase();
        console.log('Key pressed: ', key)
        if (key ==='a') {
            performTurn(berserkerStance, "⚔️ You swung your blade");
        }
        else if (key === 'h') {
            performTurn(holyStance, "✨ Healing powers of Gogo Maweni taking effect")
            
        } 
        else if (key === 'l'){
            const newLevel = levelUp();
        updateUI(monsters.reduce((s, m) => s + m.hp, 0), `⭐️ Level Up! You are now Level ${newLevel}`);       
    }
    })
