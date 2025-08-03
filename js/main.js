document.addEventListener('DOMContentLoaded', function() {
    const toolsButton = document.getElementById('tools-button');
    const toolsModal = document.getElementById('tools-modal');
    const closeToolsButton = document.getElementById('close-modal');
    
    const sampleImagesButton = document.getElementById('sample-images-button');
    const othelloButton = document.getElementById('othello-button');
    const constructionModal = document.getElementById('construction-modal');
    const closeConstructionButton = document.getElementById('close-construction-modal');

    toolsButton.addEventListener('click', function() {
        toolsModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    closeToolsButton.addEventListener('click', function() {
        toolsModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    sampleImagesButton.addEventListener('click', function() {
        constructionModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    othelloButton.addEventListener('click', function() {
        constructionModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    closeConstructionButton.addEventListener('click', function() {
        constructionModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', function(event) {
        if (event.target === toolsModal) {
            toolsModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (event.target === constructionModal) {
            constructionModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            if (toolsModal.style.display === 'block') {
                toolsModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            if (constructionModal.style.display === 'block') {
                constructionModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }
    });

    const modalContents = document.querySelectorAll('.modal-content');
    modalContents.forEach(function(modalContent) {
        modalContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
});
