// 区块滚动淡入：IntersectionObserver 给 .reveal 加 .show
var revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  var revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });
} else {
  // 不支持 IntersectionObserver 时直接全部显示
  revealEls.forEach(function (el) {
    el.classList.add('show');
  });
}

// 数据统计：进入视口后数字从 0 滚动到目标值
function animateCount(el) {
  var target = parseInt(el.getAttribute('data-count'), 10) || 0;
  var duration = 1200;
  var start = null;

  function step(timestamp) {
    if (!start) start = timestamp;
    var progress = Math.min((timestamp - start) / duration, 1);
    var current = Math.round(progress * target);
    el.textContent = current;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  }

  requestAnimationFrame(step);
}

var statNumbers = document.querySelectorAll('.stat-number');

if ('IntersectionObserver' in window) {
  var statObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.4
  });

  statNumbers.forEach(function (el) {
    statObserver.observe(el);
  });
} else {
  statNumbers.forEach(function (el) {
    el.textContent = el.getAttribute('data-count');
  });
}
