const characterData = {
    zero: {
        name: "ZERO",
        role: "NULL SUBJECT | CHRONOS USER | ASSASSIN",
        image: "images/characters/Zero.gif",
        bio: `
                    <p>A samurai assassin living in New Mecca, ZERO is a war veteran who suffers from complete amnesia regarding his past. He retains only fragmented memories that surface as nightmares and hallucinations.</p>
                    
                    <p>ZERO is dependent on CHRONOS, a powerful drug that allows him to see brief glimpses into the future and manipulate his perception of time. Without regular doses, he faces certain death through agonizing withdrawal.</p>
                    
                    <p>Once a soldier in the Cromag War, ZERO was subjected to the NULL program—a government project designed to create the perfect killing machine through memory suppression and psychological conditioning. Now he works as a contract killer, following orders delivered through his therapist while slowly uncovering the truth about his past and the conspiracy surrounding CHRONOS.</p>
                    
                    <p>He wields a katana with lethal precision and displays superhuman reflexes enhanced by CHRONOS, making him one of the deadliest individuals in New Mecca.</p>
                `
    },
    child: {
        name: "THE CHILD",
        role: "UNKNOWN | POSSIBLY RELATED TO ZERO",
        image: "images/characters/TheChild.gif",
        bio: `
                    <p>A mysterious young girl who appears unexpectedly in ZERO's life, speaking to him as though they share a history he cannot remember. Her connection to ZERO remains unclear, but her presence triggers emotional responses that cut through his amnesia.</p>
                    
                    <p>The Child asks questions that suggest intimate knowledge of ZERO's past—events and relationships that predate his memory wipe. She seems to know things about the war, about what ZERO did, and about who he was before the NULL program erased it all.</p>
                    
                    <p>Her appearances are sporadic and often unsettling, leaving ZERO to question whether she is real, a CHRONOS-induced hallucination, or a ghost from his forgotten past. Despite his confusion, ZERO feels an inexplicable pull toward protecting her.</p>
                    
                    <p>The true nature of their relationship is one of the game's central mysteries, with revelations that challenge ZERO's understanding of his own identity and the choices he made before his memories were taken.</p>
                `
    },
    therapist: {
        name: "THE PSYCHIATRIST",
        role: "THERAPIST | NULL HANDLER | LIAISON",
        image: "images/characters/ThePsychiatrist.gif",
        bio: `
                    <p>ZERO's psychiatrist serves as his handler, delivering assassination contracts disguised as therapeutic sessions. He maintains a calm, professional demeanor while manipulating ZERO into carrying out hits for unknown employers.</p>
                    
                    <p>The Psychiatrist provides ZERO with his CHRONOS supply, using the drug dependency as leverage to ensure compliance. He claims to be helping ZERO recover from his trauma, but his true allegiances remain ambiguous throughout much of the story.</p>
                    
                    <p>During their sessions, he probes ZERO's fragmented memories while carefully controlling what information ZERO receives about his past. His questions often feel more like interrogations than therapy, suggesting he's monitoring ZERO's mental state for someone else.</p>
                    
                    <p>As ZERO begins to uncover the truth about the NULL program and the conspiracy surrounding CHRONOS, the Psychiatrist's role becomes increasingly sinister, revealing him as a key piece in a much larger web of manipulation and control.</p>
                `
    },
    v: {
        name: "V",
        role: "INFORMANT | CHRONOS USER | ALLY(?)",
        image: "images/characters/V.gif",
        bio: `
                    <p>V is a mysterious informant who communicates with ZERO through phone calls and encrypted messages. Like ZERO, V is dependent on CHRONOS and appears to be caught in the same conspiracy that controls New Mecca's underworld.</p>
                    
                    <p>He speaks in riddles and warnings, providing ZERO with cryptic information about targets, threats, and the true nature of the forces manipulating them both. V seems to know far more about the CHRONOS conspiracy than he lets on.</p>
                    
                    <p>His motivations remain unclear—he helps ZERO navigate dangerous situations but always stops short of revealing the full truth. V appears to be playing his own game, possibly working toward goals that align with ZERO's survival but serve a different agenda.</p>
                    
                    <p>Despite the ambiguity surrounding his intentions, V becomes one of ZERO's few consistent contacts in a world where trust is a deadly luxury.</p>
                `
    },
    snow: {
        name: "SNOW",
        role: "CHRONOS USER | ASSASSIN | UNKNOWN AFFILIATION",
        image: "images/characters/Snow.gif",
        bio: `
                    <p>SNOW is a female assassin and fellow CHRONOS user who crosses paths with ZERO during his missions. Cold, efficient, and deadly, she operates with the same superhuman precision that CHRONOS grants its users.</p>
                    
                    <p>Her relationship with ZERO is complicated and fraught with tension. They are simultaneously allies and rivals, both trapped in the same web of dependency and manipulation but serving different masters.</p>
                    
                    <p>SNOW's past connection to ZERO—if one exists—remains buried beneath layers of memory suppression. She displays a familiarity with him that suggests they may have known each other before the NULL program, but neither can fully remember.</p>
                    
                    <p>She moves through New Mecca leaving trails of frozen bodies, her methods brutal and her loyalty uncertain. Whether she is friend, enemy, or something more complex becomes one of the story's most compelling questions.</p>
                `
    },
    headhunter: {
        name: "HEADHUNTER",
        role: "CHRONOS USER | HUNTER | THREAT",
        image: "images/characters/HeadHunter.gif",
        bio: `
                    <p>The Headhunter is a relentless and methodical killer who hunts down those who know too much about the CHRONOS conspiracy. Enhanced by the same drug that empowers ZERO, he is one of the few individuals capable of matching ZERO's combat abilities.</p>
                    
                    <p>He operates with cold efficiency, eliminating targets and tying up loose ends for the shadow organization controlling New Mecca's underworld. His arrival signals that someone has become a liability.</p>
                    
                    <p>The Headhunter's connection to the NULL program and the Cromag War remains unclear, but his skills suggest military training similar to ZERO's. He may be another subject of the same program, repurposed as a cleaner for the conspiracy.</p>
                    
                    <p>Confrontations with the Headhunter are brutal and unforgiving, pushing ZERO's abilities to their limits and forcing him to confront the reality that he is not the only weapon the NULL program created.</p>
                `
    },
    dragon: {
        name: "THE DRAGON",
        role: "CRIME LORD | CHRONOS DISTRIBUTOR | POWER BROKER",
        image: "images/characters/Dragon.gif",
        bio: `
                    <p>The Dragon is a powerful crime lord who controls much of New Mecca's criminal underworld and holds significant influence over the CHRONOS supply chain. He operates from the shadows, rarely appearing in person but making his presence felt throughout the city.</p>
                    
                    <p>As one of the primary distributors of CHRONOS, The Dragon has leverage over every user in the city, including ZERO. This control makes him a key player in the conspiracy, though whether he is pulling the strings or serving someone even more powerful remains unclear.</p>
                    
                    <p>His organization is vast and well-protected, with layers of security and loyal enforcers standing between him and any threats. Reaching The Dragon requires navigating a dangerous web of gang territory, assassins, and traps.</p>
                    
                    <p>ZERO's investigation into the CHRONOS conspiracy inevitably leads to The Dragon, setting up a confrontation that will determine not only ZERO's fate but the future of everyone dependent on the drug.</p>
                `
    },
    leon: {
        name: "LEON",
        role: "NULL PROJECT DIRECTOR | GOVERNMENT OFFICIAL | ARCHITECT",
        image: "images/characters/Leon.gif",
        bio: `
                    <p>Leon is the head of the NULL program, the government initiative responsible for creating ZERO and other memory-wiped super soldiers during the Cromag War. He represents the cold, calculating bureaucracy that views human lives as tools to be used and discarded.</p>
                    
                    <p>As the architect of the NULL program, Leon oversaw the psychological conditioning, memory suppression, and drug dependency that transformed soldiers into weapons without conscience or hesitation. He considers the program a success despite the moral atrocities committed in its name.</p>
                    
                    <p>Leon's connection to the ongoing CHRONOS conspiracy runs deep. The same technology used to control NULL subjects has been repurposed to maintain control over users throughout New Mecca, creating a system of dependency that serves larger political and economic interests.</p>
                    
                    <p>Confronting Leon means confronting the truth about ZERO's past, the war crimes committed under the NULL program, and the question of whether ZERO can ever truly be free from the programming that made him a killer.</p>
                `
    }
};

// Get modal elements
const modal = document.getElementById('characterModal');
const modalName = document.getElementById('modalName');
const modalRole = document.getElementById('modalRole');
const modalImage = document.getElementById('modalImage');
const modalBio = document.getElementById('modalBio');
const closeBtn = document.querySelector('.modal-close');

// Add click event to all character cards
document.querySelectorAll('.character-card').forEach(card => {
    card.addEventListener('click', function () {
        const characterId = this.getAttribute('data-character');
        const data = characterData[characterId];

        if (data) {
            modalName.textContent = data.name;
            modalRole.textContent = data.role;
            modalImage.src = data.image;
            modalImage.alt = data.name;
            modalBio.innerHTML = data.bio;
            modal.classList.add('active');
        }
    });
});

// Close modal
closeBtn.addEventListener('click', function () {
    modal.classList.remove('active');
});

modal.addEventListener('click', function (e) {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
    }
});

// Horizontal scroll controls (desktop only)
const scrollContainer = document.getElementById('charactersScroll');
const scrollLeftBtn = document.getElementById('scrollLeft');
const scrollRightBtn = document.getElementById('scrollRight');

scrollLeftBtn.addEventListener('click', function () {
    scrollContainer.scrollBy({
        left: -400,
        behavior: 'smooth'
    });
});

scrollRightBtn.addEventListener('click', function () {
    scrollContainer.scrollBy({
        left: 400,
        behavior: 'smooth'
    });
});

// Update arrow visibility based on scroll position
function updateArrows() {
    const scrollLeft = scrollContainer.scrollLeft;
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;

    scrollLeftBtn.style.opacity = scrollLeft > 0 ? '1' : '0.3';
    scrollRightBtn.style.opacity = scrollLeft < maxScroll - 10 ? '1' : '0.3';
}

scrollContainer.addEventListener('scroll', updateArrows);
window.addEventListener('resize', updateArrows);
updateArrows();