// Knowledge page only. Without JavaScript every post shows in full.
(function () {
  // Read more: shorten posts in the feed, then expand in place.
  document.querySelectorAll('#feed .post').forEach(function (post) {
    var body = post.querySelector('.post-body');
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'button';

    function show(open) {
      body.classList.toggle('clamped', !open);
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Show less' : 'Read more';
    }
    function openIfLinked() {
      if (location.hash === '#' + post.id) {
        show(true);
        post.scrollIntoView();
      }
    }
    button.addEventListener('click', function () {
      show(body.classList.contains('clamped'));
    });
    post.querySelector('.post-foot').prepend(button);
    show(false);
    openIfLinked();
    window.addEventListener('hashchange', openIfLinked);
  });

  // Topic filter: built from the data-topic on each item.
  var filter = document.getElementById('filter');
  if (!filter) return;
  var items = Array.from(document.querySelectorAll('[data-topic]'));
  var topics = Array.from(new Set(items.map(function (item) { return item.dataset.topic; })));

  ['All topics'].concat(topics).forEach(function (topic, index) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'button';
    button.textContent = topic;
    button.setAttribute('aria-pressed', String(index === 0));
    button.addEventListener('click', function () {
      filter.querySelectorAll('button').forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === button));
      });
      items.forEach(function (item) {
        item.hidden = index !== 0 && item.dataset.topic !== topic;
      });
      document.querySelectorAll('.section').forEach(function (section) {
        section.hidden = !section.querySelector('[data-topic]:not([hidden])');
      });
    });
    filter.append(button);
  });
  filter.hidden = false;
})();
