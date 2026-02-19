// // saare users show karaana
// let users = [
//   {
//     name: "Amisha Rathor",
//     pic: "https://i.pinimg.com/736x/e4/39/d6/e439d6ed14be8223f726c075c06c0a96.jpg",
//     bio: "Silent chaos in a loud world | not for everyone",
//   },
//   {
//     name: "Amita Sharma",
//     pic: "https://i.pinimg.com/736x/3d/22/5b/3d225bf7eeb230b1f90d17425e4ee188.jpg",
//     bio: "Living my story, one vibe at a time ✨",
//   },
//   {
//     name: "Kavya Singh",
//     pic: "https://i.pinimg.com/736x/c5/ae/8d/c5ae8d86db1f53e0f0751105f6cb11be.jpg",
//     bio: "Dream big. Stay real. Repeat.",
//   },
//   {
//     name: "Ananya Verma",
//     pic: "https://i.pinimg.com/736x/17/61/04/176104e6c56012b5bea61f6be54b1b9c.jpg",
//     bio: "Soft heart, savage mind 💫",
//   },
//   {
//     name: "Mehak Gupta",
//     pic: "https://i.pinimg.com/1200x/2f/b3/a6/2fb3a6d2ff271c2adf29123c2b48d891.jpg",
//     bio: "Collecting moments, not things.",
//   },
//   {
//     name: "Sana Khan",
//     pic: "https://i.pinimg.com/736x/ec/b3/bf/ecb3bfb804f248671f5bc7bcc40c166c.jpg",
//     bio: "Confidence level: Self-made 👑",
//   },
//   {
//     name: "Ishita Roy",
//     pic: "https://plus.unsplash.com/premium_photo-1664351560745-a14ed7bfee3d?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     bio: "Smiling through everything 🌸",
//   }
// ];

// function showUsers(arr) {
//   arr.forEach(function (user) {
//     // Create outer card div
//     const card = document.createElement("div");
//     card.className = "card";

//     // Create image
//     const img = document.createElement("img");
//     img.src = user.pic;
//     img.className = "bg-img";

//     // Create blurred-layer div
//     const blurredLayer = document.createElement("div");
//     blurredLayer.style.backgroundImage = `url(${user.pic})`;
//     blurredLayer.className = "blurred-layer";

//     // Create content div
//     const content = document.createElement("div");
//     content.className = "content";

//     // Create h3 and paragraph
//     const heading = document.createElement("h3");
//     heading.textContent = user.name;

//     const para = document.createElement("p");
//     para.textContent = user.bio;

//     // Append heading and paragraph to content
//     content.appendChild(heading);
//     content.appendChild(para);

//     // Append all to card
//     card.appendChild(img);
//     card.appendChild(blurredLayer);
//     card.appendChild(content);

//     // Finally, append card to the body or container
//     document.querySelector(".cards").appendChild(card);
//   });
// }

// showUsers(users);




// // filter karna har baar input karne pr



// let inp = document.querySelector(".inp");
// inp.addEventListener("input", function(){
//   let newUsers = users.filter((user) => {
//     return user.name.startsWith(inp.value);
//   })

//   document.querySelector(".cards").innerHTML = "";
//   showUsers(newUsers);
// })




// // show karna filtered users







let users = [
  {
    name: "Amisha Rathor",
    pic: "https://i.pinimg.com/736x/e4/39/d6/e439d6ed14be8223f726c075c06c0a96.jpg",
    bio: "Silent chaos in a loud world | not for everyone",
  },
  {
    name: "Amita Sharma",
    pic: "https://i.pinimg.com/736x/3d/22/5b/3d225bf7eeb230b1f90d17425e4ee188.jpg",
    bio: "Living my story, one vibe at a time ✨",
  },
  {
    name: "Kavya Singh",
    pic: "https://i.pinimg.com/736x/c5/ae/8d/c5ae8d86db1f53e0f0751105f6cb11be.jpg",
    bio: "Dream big. Stay real. Repeat.",
  },
  {
    name: "Ananya Verma",
    pic: "https://i.pinimg.com/736x/17/61/04/176104e6c56012b5bea61f6be54b1b9c.jpg",
    bio: "Soft heart, savage mind 💫",
  },
  {
    name: "Mehak Gupta",
    pic: "https://i.pinimg.com/1200x/2f/b3/a6/2fb3a6d2ff271c2adf29123c2b48d891.jpg",
    bio: "Collecting moments, not things.",
  },
  {
    name: "Sana Khan",
    pic: "https://i.pinimg.com/736x/ec/b3/bf/ecb3bfb804f248671f5bc7bcc40c166c.jpg",
    bio: "Confidence level: Self-made 👑",
  },
  {
    name: "Ishita Roy",
    pic: "https://plus.unsplash.com/premium_photo-1664351560745-a14ed7bfee3d?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Smiling through everything 🌸",
  }
];

// DOM elements once
const cardsContainer = document.querySelector(".cards");
const inp = document.querySelector(".inp");

// Create cards
function showUsers(arr) {
  cardsContainer.innerHTML = "";
  const fragment = document.createDocumentFragment();

  arr.forEach(user => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = user.pic;
    img.className = "bg-img";

    const blurredLayer = document.createElement("div");
    blurredLayer.className = "blurred-layer";
    blurredLayer.style.backgroundImage = `url(${user.pic})`;

    const content = document.createElement("div");
    content.className = "content";

    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const para = document.createElement("p");
    para.textContent = user.bio;

    content.appendChild(heading);
    content.appendChild(para);

    card.append(img);
    card.append(blurredLayer);
    card.append(content);

    fragment.appendChild(card);
  });

  cardsContainer.appendChild(fragment);
}

// Initial load
showUsers(users);

// Debounce function to optimise input
function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Serach handler
const handleSearch = debounce(function () {
  const searchText = inp.value.trim().toLowerCase();

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().startsWith(searchText)
  );

  showUsers(filteredUsers);
}, 300);

// Event listener
inp.addEventListener("input", handleSearch);
