// Simple lazy-loading polyfill / helper to add native loading attribute where supported
(function(){
  if('loading' in HTMLImageElement.prototype){
    // native lazy loading supported, nothing else required
    return;
  }
  // Fallback: small IntersectionObserver
  var lazyImages = [].slice.call(document.querySelectorAll('img[loading="lazy"]'));
  if('IntersectionObserver' in window){
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          var img = entry.target;
          if(img.dataset && img.dataset.src){ img.src = img.dataset.src; }
          observer.unobserve(img);
        }
      });
    });
    lazyImages.forEach(function(img){ observer.observe(img); });
  } else {
    // last resort: load all
    lazyImages.forEach(function(img){ if(img.dataset && img.dataset.src) img.src = img.dataset.src; });
  }
})();
