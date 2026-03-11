function describeRoom(room) {
  switch (room.toLowerCase()) {
    case 'foyer':
      return 'The foyer smells of dust and old wood; a chandelier hangs precariously overhead.';
    case 'kitchen':
      return 'Broken plates litter the kitchen floor and an old radio crackles in the corner.';
    case 'hallway':
      return 'The hallway stretches into darkness, lined with faded portraits whose eyes seem to follow you.';
    default:
      return 'You stand in an unremarkable room, unsure of what it once was.';
  }
}


function displayNode(index) {
  const node = storyNodes[index];
  if (!node) {
    console.error('No node at index', index);
    return;
  }

  const imgEl = document.getElementById('scene-image');
  const textEl = document.getElementById('scene-text');
  const titleEl = document.getElementById('scene-title');
  const choicesEl = document.getElementById('choices-container');

  titleEl.textContent = node.title || 'Untitled';
  imgEl.src = node.image;
  imgEl.alt = node.title || 'scene';
  textEl.textContent = node.text;

  choicesEl.innerHTML = '';

  if (node.choices && node.choices.length > 0) {
    node.choices.forEach(choice => {
      const btn = document.createElement('button');
      btn.textContent = choice.text;
      btn.addEventListener('click', () => {
        if (typeof choice.next === 'number') {
          displayNode(choice.next);
        } else {
          console.warn('Choice has no next index:', choice);
        }
      });
      choicesEl.appendChild(btn);
    });
  } else {
    const msg = document.createElement('p');
    msg.textContent = 'There is no way forward.';
    choicesEl.appendChild(msg);
  }
}

const exampleNode = {
  title: 'Foyer',
  image: 'images/foyer.jpg',
  text: 'You step into the dusty foyer. The air is stale and you can hear the floorboards creak underfoot.',
  choices: [
    { text: 'Go to the kitchen', next: 1 },
    { text: 'Walk down the hallway', next: 2 },
  ],
};

console.log(exampleNode.image);
console.log(exampleNode.text);
console.log(exampleNode.choices);

const storyNodes = [
  exampleNode,
  {
    title: 'Kitchen',
    image: 'images/kitchen.jpg',
    text: 'The kitchen is cluttered with rusty pans and a sink full of murky water.',
    choices: [
      { text: 'Return to the foyer', next: 0 },
      { text: 'Open the pantry', next: 4 },
    ],
  },
  {
    title: 'Hallway',
    image: 'images/hallway.jpg',
    text: 'Portraits line the hallway, their faces blurred by time.',
    choices: [
      { text: 'Enter the living room', next: 3 },
      { text: 'Head upstairs', next: 5 },
    ],
  },
  {
    title: 'Living Room',
    image: 'images/living_room.jpg',
    text: 'A torn couch sits in the middle of the room; the television is covered in dust.',
    choices: [
      { text: 'Sit on the couch', next: 6 },
      { text: 'Go back to the hallway', next: 2 },
    ],
  },
  {
    title: 'Pantry',
    image: 'images/pantry.jpg',
    text: 'Shelves in the pantry are empty save for a spider web glistening in the corner.',
    choices: [
      { text: 'Return to the kitchen', next: 1 },
    ],
  },
  {
    title: 'Upstairs Landing',
    image: 'images/upstairs.jpg',
    text: 'The upstairs landing is quiet; a single window lets in a thin beam of light.',
    choices: [
      { text: 'Go back down the hallway', next: 2 },
    ],
  },
  {
    title: 'Couch',
    image: 'images/couch.jpg',
    text: 'You sit on the worn couch. It creaks ominously under your weight.',
    choices: [
      { text: 'Stand up and return to the living room', next: 3 },
    ],
  },
];

console.log('storyNodes length:', storyNodes.length);
storyNodes.forEach((node, i) => console.log(i, node.title, node.image, node.text, node.choices));

window.addEventListener('DOMContentLoaded', () => {
  console.log(describeRoom('foyer'));
  console.log(describeRoom('kitchen'));
  console.log(describeRoom('hallway'));
  console.log(describeRoom('attic'));

  console.log('storyNodes length:', storyNodes.length);
  storyNodes.forEach((node, i) =>
    console.log(i, node.title, node.image, node.text, node.choices)
  );

  logAllNodes();

  displayNode(0);
});

function logAllNodes() {
  storyNodes.forEach((node, idx) => {
    console.log(`Node ${idx}:`, node.text);
  });
}

logAllNodes();

window.describeRoom = describeRoom;
window.displayNode = displayNode;
window.logAllNodes = logAllNodes;