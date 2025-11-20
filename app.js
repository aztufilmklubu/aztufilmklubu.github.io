const events = {
  upcoming: [
    {
      title: "Studio Ghibli axşamı: Spirited Away",
      date: "2 fevral, 19:00",
      venue: "AzTU Mədəniyyət zalı",
      description: "Miyazakinin klassik əsəri ilə animasiyanın poetikasını kəşf edirik.",
      tag: "Animasiya"
    },
    {
      title: "Avropa kinosu: The Great Beauty",
      date: "9 fevral, 18:30",
      venue: "AzTU Kitabxanası",
      description: "Sorrentinonun Roma panoraması üzərindən müasir cəmiyyət satirası.",
      tag: "Dram"
    },
    {
      title: "Yeni dalğa retrospektivi",
      date: "16 fevral, 19:15",
      venue: "AzTU Kinoteatrı",
      description: "Godard, Truffaut və Vardanın qısa seçməsi ilə müzakirə gecəsi.",
      tag: "Retrospektiv"
    }
  ],
  past: [
    {
      title: "Psixoloji triller gecəsi: Black Swan",
      date: "26 yanvar",
      venue: "AzTU Kinoteatrı",
      description: "Aronofskinin güc, ehtiras və ambisiya haqqında filmini müzakirə etdik.",
      tag: "Thriller"
    },
    {
      title: "Azərbaycan kinosu: Nar Bağı",
      date: "19 yanvar",
      venue: "AzTU Mədəniyyət zalı",
      description: "Yerli kino səhəri: cəmiyyət və insan münasibətlərinə poetik baxış.",
      tag: "Yerli film"
    }
  ]
};

const reviews = [
  {
    event: "Psixoloji triller gecəsi: Black Swan",
    rating: 5,
    comment: "Bale səhnələrinin gərginliyi salonda hiss olunurdu, müzakirə çox dolğun keçdi!",
    time: "2 gün əvvəl"
  },
  {
    event: "Azərbaycan kinosu: Nar Bağı",
    rating: 4,
    comment: "Rejissorun vizual dili heyran etdi, amma səs qurğusu zəif idi.",
    time: "1 həftə əvvəl"
  }
];

function createEventCard(event) {
  const card = document.createElement("article");
  card.className = "card event";
  card.innerHTML = `
    <div class="event__meta">
      <span class="event__tag">${event.tag}</span>
      <span>${event.date}</span>
    </div>
    <h3>${event.title}</h3>
    <p class="event__desc">${event.description}</p>
    <div class="event__meta">
      <span>${event.venue}</span>
      <span class="event__cta">Daha çox →</span>
    </div>
  `;
  return card;
}

function renderEvents() {
  const upcomingList = document.getElementById("upcoming-list");
  const pastList = document.getElementById("past-list");

  events.upcoming.forEach(event => upcomingList.appendChild(createEventCard(event)));
  events.past.forEach(event => pastList.appendChild(createEventCard(event)));
}

function renderDropdown() {
  const select = document.getElementById("event");
  events.past.forEach(event => {
    const option = document.createElement("option");
    option.value = event.title;
    option.textContent = event.title;
    select.appendChild(option);
  });
}

function renderReviews() {
  const list = document.getElementById("review-list");
  const counter = document.getElementById("review-count");
  list.innerHTML = "";

  reviews.forEach(review => {
    const item = document.createElement("div");
    item.className = "review";
    item.innerHTML = `
      <div class="review__meta">
        <span>${review.event}</span>
        <span class="review__rating">${"★".repeat(review.rating)}</span>
      </div>
      <p class="review__comment">${review.comment}</p>
      <p class="hint">${review.time}</p>
    `;
    list.appendChild(item);
  });

  counter.textContent = `${reviews.length} rəy`;
}

function setupRatingButtons() {
  const buttons = document.querySelectorAll('.rating button');
  const ratingInput = document.getElementById('rating');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      ratingInput.value = button.dataset.value;
      buttons.forEach(btn => btn.classList.toggle('active', btn === button));
    });
  });
}

function handleFormSubmit() {
  const form = document.getElementById('review-form');
  const status = document.querySelector('.form__status');

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const selectedEvent = data.get('event');
    const rating = Number(data.get('rating'));
    const comment = data.get('comment');

    if (!selectedEvent || !rating || !comment) {
      status.textContent = 'Zəhmət olmasa bütün xanaları doldur.';
      return;
    }

    reviews.unshift({
      event: selectedEvent,
      rating,
      comment,
      time: 'indi əlavə edildi'
    });

    form.reset();
    document.querySelectorAll('.rating button').forEach(btn => btn.classList.remove('active'));
    status.textContent = 'Rəyin göndərildi!';
    renderReviews();
  });
}

function init() {
  renderEvents();
  renderDropdown();
  renderReviews();
  setupRatingButtons();
  handleFormSubmit();
}

init();
