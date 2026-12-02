let data = [
  {
    name: "- Jane Austen -",
    quote:
      "You pierce my soul. I am half agony, half hope. Tell me not that I am too late, that such precious feelings are gone for ever. I offer myself to you again with a heart even more your own than when I almost broke it, eight years and a half ago. I have loved none but you.",
    photo: "images/1.png",
  },
  {
    name: "- Charles Dickens -",
    quote:
      "I loved her against reason, against promise, against peace, against hope, against happiness, against all discouragement that could be.",
    photo: "images/2.png",
  },
  {
    name: "- Pablo Neruda -",
    quote:
      "I love you without knowing how, or when, or from where. I love you simply, without problems or pride: I love you in this way because I do not know any other way of loving but this, in which there is no I or you, so intimate that your hand upon my chest is my hand, so intimate that when I fall asleep your eyes close.",
    photo: "images/3.png",
  },
  {
    name: "- Ian McEwan -",
    quote:
      "I've never had a moment's doubt. I love you. I believe in you completely. You are my dearest one. My reason for life.",
    photo: "images/4.png",
  },
  {
    name: "- Emily Brontë -",
    quote:
      "It would degrade me to marry Heathcliff now; so he shall never know how I love him; and that, not because he's handsome, Nelly, but because he's more myself than I am. Whatever our souls are made of, his and mine are the same.",
    photo: "images/5.png",
  },
  {
    name: "- Elizabeth Barrett Browning -",
    quote:
     "How do I love thee? Let me count the ways. I love thee to the depth and breadth and height my soul can reach, when feeling out of sight; I love thee to the level of steady stars, in the deep heavens of their night. I love thee with the breath, smiles, tears, of all my life; and, if God choose, I shall but love thee better after death.",
    photo: "images/6.png",
  },
  {
    name: "- Gabriel García Márquez -",
    quote:
      "I have waited for this opportunity for more than half a century, to repeat to you once again my vow of eternal fidelity and everlasting love.",
    photo: "images/7.png",
  },
  {
    name: "- William Goldman -",
    quote:
      "I thought an hour ago that I loved you more than any woman has ever loved a man, but a half hour after that I knew that what I felt before was nothing compared to what I felt then. But ten minutes after that, I understood that my previous love was a puddle compared to the high seas before a storm.",
    photo: "images/8.png",
  },
  {
    name: " — William Shakespeare -",
    quote:
      "Love is not love which alters when it alteration finds, or bends with the remover to remove. O no! it is an ever-fixed mark that looks on tempests and is never shaken; it is the star to every wandering bark, whose worth's unknown, although his height be taken.",
    photo: "images/9.png",
  },
    {
    name: "  — Rabindranath Tagore -",
    quote:
     "I seem to have loved you in numberless forms, numberless times, in life after life, in age after age forever. In endless ages past, and in the future without end, our souls' unfulfilled errand flows on from life to life, and our meeting seems to have been long intended, for our words of surprise, 'We met as if we had met before!' and our hearts' unaccountable fear of separation, as if of old we had been great friends.",
    photo: "images/10.png",
  },
];

let quote = document.getElementsByClassName("quote");
let name = document.getElementsByClassName("name");
let photo = document.getElementsByClassName("photo");

    let roll = 1;
setInterval(() => {
    quote[0].textContent = data[roll].quote;
    name[0].textContent = data[roll].name;
    photo[0].src = data[roll].photo;
    roll++;
    if (roll === data.length) {
        roll = 0;
    }
}, 5000);