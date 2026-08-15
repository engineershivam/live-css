//chrome.devtools.panels.create('CSS Tester', '', 'editor.html');

chrome.devtools.panels.elements.createSidebarPane(
    'CSS Tester',
    function(sidebar) {
        sidebar.setPage('editor.html');
    }
);