const cvLink = document.querySelector('.cv-block');
const flag = document.querySelector('.languageSelected');

function updateCvLink() {
    const lang = flag.src.split('/').pop().split('_')[0];
    cvLink.href = `download/cv_lucas_vaugrente_${lang}.pdf`;
}

new MutationObserver(updateCvLink).observe(flag, {
    attributes: true,
    attributeFilter: ['src'],
});

updateCvLink();