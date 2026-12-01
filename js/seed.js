/* Demo data. Every person, book and line of text here is fictional and
   written for this prototype. */
const Seed = (() => {
  const VERSION = 3;
  const DAY = 86400000;

  const users = [
    { id: 'u_maya', name: 'Maya Okafor', handle: 'maya', type: 'adult', color: '#2f5d50', bio: 'Commuter reader. Mysteries on the train, poetry before bed.' },
    { id: 'u_daniel', name: 'Daniel Reyes', handle: 'dreyes', type: 'adult', color: '#8a4b2a', bio: 'Science fiction, mostly. Will argue about endings.' },
    { id: 'u_priya', name: 'Priya Shah', handle: 'priya', type: 'adult', color: '#6b3fa0', bio: 'Literary fiction and anything with a garden in it.' },
    { id: 'u_tom', name: 'Tom Whitfield', handle: 'tomw', type: 'adult', color: '#1f5f8b', bio: 'Short stories on night shifts.' },
    { id: 'u_ellen', name: 'Ellen Marsh', handle: 'ellenmarsh', type: 'adult', color: '#a0392f', isAuthor: true, bio: 'I write mysteries set by the sea and the occasional gardening book.' },
    { id: 'u_rui', name: 'Rui Costa', handle: 'ruicosta', type: 'adult', color: '#3c6e2f', isAuthor: true, bio: 'Novelist. Quiet books about numbers, machines and families.' },
    { id: 'u_hana', name: 'Hana Mori', handle: 'hanamori', type: 'adult', color: '#c0702a', isAuthor: true, bio: 'Picture books and early readers. Former primary school teacher.' },
    { id: 'u_leo', name: 'Leo', handle: 'leo', type: 'child', parentId: 'u_maya', color: '#e4572e', bio: 'I like dragons and books with jokes.' },
    { id: 'u_zara', name: 'Zara', handle: 'zara', type: 'child', parentId: 'u_priya', color: '#2e86ab', bio: 'Owls are my favourite.' },
    { id: 'u_sam', name: 'Sam', handle: 'sam', type: 'child', parentId: 'u_daniel', color: '#7a9e1f', bio: 'Learning to read big books!' },
  ];

  const friendships = [
    ['u_maya', 'u_daniel'], ['u_maya', 'u_priya'], ['u_maya', 'u_tom'], ['u_daniel', 'u_priya'], ['u_priya', 'u_ellen'],
    ['u_leo', 'u_zara'], ['u_leo', 'u_sam'],
  ];

  // [bookId, authorId, section, genre, title, blurb, price, colour, chapters: [title, price, text]]
  const books = [
    ['b_ledger', 'u_ellen', 'adults', 'Mystery', 'The Lighthouse Ledger', 'A lighthouse keeper finds an entry in her logbook dated a week in the future, in her own handwriting.', 6.99, '#24415c', [
      ["The Keeper's Count", 0, `Every night at nine, Agnes Pell climbed the hundred and twelve steps of the Carrick Point light and wrote one line in the ledger: the date, the weather, the ships seen.

For forty years the lines were dull. Then, on the night of the October gale, she found an entry already waiting for her, written in her own hand, dated a week ahead.

"Fog. No ships. A man on the rocks who should not be there."

She closed the book, opened it again, and the line was still there.`],
      ['Low Tide', 1.49, `The tide went out further than Agnes had ever seen, leaving the harbour floor bare and gleaming like a plate licked clean.

Down among the weed lay the hull of the Merrow, the supply boat that had vanished in 1961. Children climbed over it before their mothers called them back.

Constable Rook came up the steps at noon, breathing hard. "You keep the record," he said. "Tell me what you wrote the night she went down."

Agnes had not been keeper in 1961. But the ledger, when she turned to that page, had her handwriting in it.`],
      ['What the Lamp Saw', 1.49, `On the seventh night the fog came, exactly as written. Agnes kept the lamp turning and watched the rocks below.

At ten past two a figure stood up out of the water as if it had been waiting there all along. He wore a supply-boat jersey and looked no older than twenty.

"You've been keeping count," he called up. "Someone has to know we were here."

She wrote it down. It was the last entry in the ledger, and when she turned the page, the rest of the book was blank and clean, ready for someone new.`],
    ]],
    ['b_salt', 'u_rui', 'adults', 'Science fiction', 'Salt and Static', 'The desalination towers on a drought-struck coast start to sing, and only the pump engineer thinks they should be heard.', 7.99, '#1d5c63', [
      ['Signal', 0, `The desalination towers on the coast at Varn hummed at the same pitch for eleven years. Then one morning they changed key.

Imke, who repaired the pumps, heard it first. It was a small change, a rising third, the kind of interval a person makes when asking a question.

She logged it as a fault. The next day the towers answered themselves, a falling third, and the fault log refused to save.`],
      ['The Desalination Choir', 1.99, `By the end of the month all forty towers were singing. Engineers came from the capital with meters and frowns and left with recordings they played to their children at night.

Imke learned to read the pattern. Low notes meant salt was high. Long chords meant a storm far out at sea, two days before the satellites saw it.

"They're not broken," she told the board. "They're listening to the ocean and telling us what it says."

The board voted to switch them off. Imke voted to stay late.`],
      ['Static Season', 1.99, `The shutdown order came on the first cold morning. One by one the towers fell quiet until only the oldest, Tower Nine, was still humming.

Imke sat with her back against its warm steel and sang the rising third. The tower answered, softly, then sent something new: a long, slow phrase that rose and rose and did not come down.

Out at sea, the water began to clear. By evening the readings showed fresh water spreading from the coast in a perfect ring, and nobody on the board could explain it, and nobody switched off Tower Nine.`],
    ]],
    ['b_gardens', 'u_ellen', 'adults', 'Non-fiction', 'A Year of Small Gardens', 'Growing food and flowers in the space you actually have: a windowsill, a balcony, a borrowed half-plot.', 4.99, '#5a7d2a', [
      ['Windowsills', 0, `Start with a sill that gets four hours of light and a pot with a hole in the bottom. That is the whole of the equipment list.

Basil sulks in a draught, so keep it away from the window frame. Chives will forgive almost anything. Mint will try to take over the flat, which is why it gets its own pot and a stern word.

Water in the morning, not at night. Turn the pots a quarter-turn every Sunday so the plants don't all lean one way like commuters waiting for a train.`],
      ['Balconies', 0.99, `A balcony is a windowsill with ambition. Before you buy anything, stand out there at noon, at four and at seven, and note where the shade falls.

Wind is the real enemy up high. Tall plants need a sheltered corner or a lattice to lean on; low trailing plants like thyme and nasturtium cope best.

Weigh your pots before you fill them. Wet compost is heavier than you think, and your downstairs neighbour will be grateful you checked.`],
      ['The Allotment Waiting List', 0.99, `The waiting list for a council allotment in most cities is longer than a mortgage. Put your name down anyway; then ask the site secretary if anyone needs help with a plot.

Half-plots are common, and many older plot holders are glad of a second pair of hands. You will learn more in one season of shared digging than in a shelf of books, this one included.

Bring biscuits. Allotments run on biscuits.`],
    ]],
    ['b_arith', 'u_rui', 'adults', 'Literary fiction', 'The Quiet Arithmetic', "After her father's funeral, a woman finds his careful sums in every drawer, and one remainder she can't explain.", 5.99, '#6b3e26', [
      ['Remainders', 0, `After the funeral, Nell found her father's sums in every drawer of the house: the cost of the boiler, the price of bread in 1974, the number of days between her birthday and his.

He had been a bookkeeper for a seed merchant and he had never stopped counting. The numbers were small and neat and mostly added up.

At the bottom of the last page, beneath a long column, he had written a remainder and circled it twice. Seven. Nothing on the page said seven of what.`],
      ['Long Division', 1.29, `Nell's brother wanted to sell the house by Christmas. Nell wanted to understand the seven.

She spread the papers across the kitchen table and divided them by year, then by subject, then by the colour of the ink. Blue for bills. Black for the business. Green, only in the last ten years, for something else.

The green sums were all about her. Bus fares to her flat. The cost of the phone calls on Sundays. Hours, carefully estimated, spent waiting for her to ring back.`],
      ['Carrying the One', 1.29, `She found the seven in the end, in the green ink, on the back of a seed catalogue: seven visits she had cancelled in the last year he was alive.

He had not written it as a complaint. Beside it, in the same careful hand, he had written: "Carry the one. She is busy. She is well. That is the sum that matters."

Nell sat at the table until the light went. Then she rang her brother, and for the first time in years they talked until neither of them could think of anything left to count.`],
    ]],
    ['b_north', 'u_ellen', 'adults', 'Short stories', 'Northbound Night Train', 'Three linked stories from one overnight train. Free to read and download.', 0, '#3a2f5c', [
      ['Platform Four', 0, `The 23:40 to the north leaves from platform four, and it is never on time. Ruth has taken it every Friday for six years and has come to like the waiting: the cold bench, the pigeon who works the night shift, the announcer who apologises as if he means it.

Tonight there is a boy on the bench with a violin case and no coat. When the train finally comes, he looks at her as if asking permission, and she nods, though she has no idea what she has agreed to.`],
      ['The Sleeper Car', 0, `In the sleeper car the bunks fold down like secrets. The attendant brings tea in thick white cups and tells everyone the same joke about the bridge at Dunmore.

The boy with the violin plays one tune, very quietly, somewhere past midnight. Nobody complains. In the next compartment an old man starts to hum along, and by the time the train crosses the bridge, the whole carriage knows the words to a song none of them has heard before.`],
      ['Dawn at the Border', 0, `At dawn the train stops at the border for no reason that anyone explains. Fog sits in the valley like milk in a saucer.

The boy gets off with his violin. On the platform a woman is waiting with a coat over her arm, and she wraps it around him before she says a word.

Ruth watches until the train pulls away. She has taken this journey three hundred times, and only now does it occur to her that other people are always arriving somewhere too.`],
    ]],
    ['k_moon', 'u_hana', 'kids', 'Bedtime', 'Pip and the Paper Moon', 'Pip folds a moon out of silver paper. Then the wind borrows it.', 3.99, '#2b4c8c', [
      ['Pip Folds a Moon', 0, `Pip could not sleep, because the moon had gone behind a cloud and would not come out.

So Pip took a sheet of silver paper and folded it once, twice, three times, until it was round and shiny and just the right size.

Pip stuck the paper moon to the window. "There," said Pip. "Now the night has a light."`],
      ['The Wind Borrows It', 0.79, `In the night, the window blew open. Whoosh! The wind took Pip's paper moon and carried it over the garden, over the river, over the hills.

Pip ran outside in slippers. "Wind! That is my moon!"

"I only want to borrow it," whispered the wind. "The owls have lost their way home."`],
      ['Home by Lantern', 0.79, `Pip followed the paper moon to the old oak tree. Six little owls were sitting on a branch, blinking at the shiny light.

"Hoo," said the biggest owl. "Now we can see our nest."

The wind brought the moon back to Pip and set it gently in Pip's hand. By then the real moon had come out too, round and bright, and it looked a little bit jealous.`],
    ]],
    ['k_dragon', 'u_hana', 'kids', 'Adventure', 'The Dragon Who Hated Fire', 'Ember is a dragon who cannot stand fire. When the village runs out of firewood, that turns out to be useful.', 4.49, '#b5452b', [
      ['Ember Says No', 0, `Ember was a dragon, and all dragons breathe fire. All dragons except Ember.

"Fire is too hot," said Ember. "It burns the toast. It singes the flowers. It makes my nose itch."

The other dragons laughed so hard they puffed smoke rings. But Ember just folded her wings and ate a cold cucumber sandwich.`],
      ['The Soup Problem', 0.99, `One winter the village by the mountain ran out of firewood. Nobody could cook soup. Nobody could warm their hands.

"Ember can help!" said a little girl called Tess.

"But I do not like fire," said Ember, and her tail drooped.

"Then help us another way," said Tess. So Ember flew to the forest and carried back the biggest, driest logs she could find, a whole mountain of them.`],
      ['A Very Cold Hero', 0.99, `That night the whole village had soup. Carrot soup, pea soup, and a strange green soup that Tess's grandad invented.

They gave the first bowl to Ember. She let it cool for a very long time.

"You are a hero," said Tess.

"I am a cold hero," said Ember, smiling. "That is the best kind."`],
    ]],
    ['k_gran', 'u_rui', 'kids', 'Funny', 'Robo-Gran', 'Gran gets a robot helper. The robot gets a lot of practice at card games.', 3.49, '#3f7f6a', [
      ['Gran Gets an Upgrade', 0, `When Gran broke her hip, Dad ordered a robot helper. It arrived in a box the size of a fridge and introduced itself as Unit 7.

Gran looked at it over her glasses. "You'll be called Mabel," she said. "And you'll learn to play cards."

By teatime Mabel had lost forty-six games of snap and was enjoying every single one.`],
      ['Too Many Biscuits', 0.69, `Mabel was programmed to keep Gran healthy. Gran was programmed, mostly, by biscuits.

Every time Mabel hid the biscuit tin, Gran found it. Behind the bread bin. Inside the piano. Once, on top of Mabel's own head.

"Biscuits are bad for you," said Mabel.

"So is being bored," said Gran, and she dunked one in her tea.`],
      ['Reboot Day', 0.69, `One morning Mabel would not switch on. Her lights stayed dark and her voice stayed quiet.

Gran sat beside her all day. She told Mabel about dancing in 1962, about the dog called Trumpet, about how to cheat at snap.

When Mabel finally blinked awake, the first thing she said was, "Gran, I have missed you." The second thing was, "And I know where the biscuits are."`],
    ]],
    ['k_sneeze', 'u_hana', 'kids', 'Early readers', "Mo's Enormous Sneeze", 'A very short book about a very big sneeze. Free for everyone.', 0, '#d18a1f', [
      ['Tickle', 0, `Mo had a tickle in his nose. A tiny tickle. A wiggly tickle.

Mo wiggled his nose. The tickle wiggled back.`],
      ['Ah... Ah...', 0, `"Ah..." said Mo. The cat ran under the bed.

"Ah... ah..." said Mo. The birds flew off the fence.

"Ah... ah... AH..." said Mo. Mum put down her cup and held on to the table.`],
      ['CHOO!', 0, `"CHOO!"

The curtains flapped. The hats flew off the hooks. The dandelions in the garden puffed all their seeds into the sky.

"Bless you," said Mum.

"Thank you," said Mo. "That feels much better."`],
    ]],
  ];

  function create() {
    const now = Date.now();
    const s = {
      version: VERSION,
      currentUserId: 'u_maya',
      users: {},
      friendRequests: [],
      groups: [],
      books: {},
      chapters: {},
      library: {},
      ratings: {},
      recommendations: [],
      sales: [],
      requests: [],
      activity: [],
    };

    users.forEach((u, i) => {
      s.users[u.id] = { isAuthor: false, parentId: null, ...u, friends: [], joined: now - (400 - i * 20) * DAY };
      s.library[u.id] = { books: [], chapters: [], reading: [], pile: [], finished: [] };
    });
    for (const [a, b] of friendships) {
      s.users[a].friends.push(b);
      s.users[b].friends.push(a);
    }
    s.friendRequests.push({ from: 'u_rui', to: 'u_maya', at: now - 2 * DAY }, { from: 'u_sam', to: 'u_zara', at: now - DAY });

    books.forEach(([id, authorId, section, genre, title, blurb, price, color, chapters], i) => {
      const chapterIds = chapters.map(([ctitle, cprice, content], j) => {
        const cid = `${id}_c${j + 1}`;
        s.chapters[cid] = { id: cid, bookId: id, title: ctitle, price: cprice, content };
        return cid;
      });
      s.books[id] = { id, authorId, section, genre, title, blurb, price, color, chapterIds, published: true, createdAt: now - (90 - i * 9) * DAY };
    });

    const L = s.library;
    Object.assign(L.u_maya, { books: ['b_ledger'], chapters: ['b_salt_c2'], reading: ['b_ledger'], pile: ['b_salt', 'b_arith'], finished: ['b_north'] });
    Object.assign(L.u_daniel, { books: ['b_salt'], reading: ['b_salt'], pile: ['b_gardens'], finished: ['b_ledger', 'b_north'] });
    Object.assign(L.u_priya, { books: ['b_arith', 'b_gardens'], reading: ['b_arith'], pile: ['b_ledger'], finished: ['b_gardens'] });
    Object.assign(L.u_tom, { reading: ['b_north'], pile: ['b_salt', 'b_ledger'] });
    Object.assign(L.u_ellen, { reading: ['b_arith'] });
    Object.assign(L.u_leo, { books: ['k_dragon'], reading: ['k_dragon'], pile: ['k_moon'], finished: ['k_sneeze'] });
    Object.assign(L.u_zara, { books: ['k_moon'], reading: ['k_moon'], pile: ['k_gran'], finished: ['k_sneeze'] });
    Object.assign(L.u_sam, { reading: ['k_sneeze'], pile: ['k_dragon'] });

    const R = (uid, pairs) => (s.ratings[uid] = Object.fromEntries(pairs));
    R('u_maya', [['b:b_north', 5], ['b:b_ledger', 4], ['c:b_ledger_c1', 5], ['c:b_salt_c2', 4]]);
    R('u_daniel', [['b:b_salt', 5], ['b:b_ledger', 4], ['b:b_north', 4], ['c:b_salt_c2', 5], ['c:b_salt_c3', 5]]);
    R('u_priya', [['b:b_arith', 5], ['b:b_gardens', 4], ['c:b_arith_c3', 5], ['c:b_gardens_c3', 5]]);
    R('u_tom', [['b:b_north', 5], ['c:b_north_c2', 5]]);
    R('u_leo', [['b:k_dragon', 5], ['b:k_sneeze', 4], ['c:k_dragon_c3', 5]]);
    R('u_zara', [['b:k_moon', 5], ['b:k_sneeze', 5], ['c:k_moon_c3', 5]]);
    R('u_sam', [['b:k_sneeze', 5]]);

    s.recommendations.push(
      { id: 'rec1', from: 'u_daniel', to: 'u_maya', kind: 'book', targetId: 'b_salt', note: "You'll love the choir chapter. Read it with headphones on.", at: now - 3 * DAY, read: false },
      { id: 'rec2', from: 'u_priya', to: 'u_maya', kind: 'chapter', targetId: 'b_arith_c1', note: "Just the first chapter. It's free and it got me.", at: now - 5 * DAY, read: true },
      { id: 'rec3', from: 'u_zara', to: 'u_leo', kind: 'book', targetId: 'k_moon', note: 'There are OWLS in it', at: now - DAY, read: false }
    );

    s.requests.push({ id: 'req1', childId: 'u_leo', parentId: 'u_maya', kind: 'book', targetId: 'k_moon', status: 'pending', at: now - 6 * 3600000 });

    const sale = (buyerId, kind, targetId, daysAgo, payerId = buyerId) => {
      const amount = kind === 'book' ? s.books[targetId].price : s.chapters[targetId].price;
      s.sales.push({ id: `s${s.sales.length + 1}`, buyerId, payerId, kind, targetId, amount, at: now - daysAgo * DAY });
    };
    sale('u_maya', 'book', 'b_ledger', 20);
    sale('u_maya', 'chapter', 'b_salt_c2', 4);
    sale('u_daniel', 'book', 'b_salt', 30);
    sale('u_priya', 'book', 'b_arith', 12);
    sale('u_priya', 'book', 'b_gardens', 40);
    sale('u_leo', 'book', 'k_dragon', 15, 'u_maya');
    sale('u_zara', 'book', 'k_moon', 9, 'u_priya');
    sale('u_tom', 'chapter', 'b_ledger_c2', 2);
    sale('u_tom', 'chapter', 'b_ledger_c3', 1);

    const act = (userId, type, data, hoursAgo) => s.activity.push({ id: `a${s.activity.length + 1}`, userId, type, ...data, at: now - hoursAgo * 3600000 });
    act('u_daniel', 'shelf', { shelf: 'reading', bookId: 'b_salt' }, 5);
    act('u_priya', 'rated', { kind: 'chapter', id: 'b_arith_c3', n: 5 }, 9);
    act('u_tom', 'shelf', { shelf: 'pile', bookId: 'b_ledger' }, 20);
    act('u_priya', 'shelf', { shelf: 'pile', bookId: 'b_ledger' }, 30);
    act('u_daniel', 'shelf', { shelf: 'finished', bookId: 'b_north' }, 50);
    act('u_zara', 'shelf', { shelf: 'reading', bookId: 'k_moon' }, 8);
    act('u_sam', 'shelf', { shelf: 'pile', bookId: 'k_dragon' }, 12);
    act('u_leo', 'rated', { kind: 'book', id: 'k_dragon', n: 5 }, 26);
    s.activity.sort((a, b) => b.at - a.at);

    s.groups.push(
      { id: 'g_thursday', name: 'Thursday Book Club', ownerId: 'u_maya', members: ['u_maya', 'u_daniel', 'u_priya'], createdAt: now - 60 * DAY },
      { id: 'g_scifi', name: 'Sci-fi Swap', ownerId: 'u_daniel', members: ['u_daniel', 'u_maya'], createdAt: now - 30 * DAY },
      { id: 'g_dragons', name: 'Dragon Readers', ownerId: 'u_leo', members: ['u_leo', 'u_zara', 'u_sam'], createdAt: now - 10 * DAY }
    );
    return s;
  }

  return { VERSION, create };
})();

if (typeof module !== 'undefined') module.exports = Seed;
