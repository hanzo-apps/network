// Every page is prerendered into its own file and <html> is marked data-path with its path. The host answers any
// other address (an unknown path, an old path that redirects) with index.html, which holds the home page's markup:
// hide it until the app has cleared it, so a visitor never sees the home page under another address.
// A classic external script in <head>, so it runs before first paint and CSP allows it. main.tsx shows the page again.
;(function () {
  var d = document.documentElement
  var path = location.pathname.replace(/\/+$/, '') || '/'
  if (d.getAttribute('data-path') !== path) {
    d.hidden = true
    // If the app never runs (a blocked or failed bundle), show what there is rather than a blank page.
    setTimeout(function () { d.hidden = false }, 5000)
  }
})()
