var digitalData = {
    "page": {
        "pageInfo": {
            "pageName": "testering"
        }
    }
};

sessionStorage.setItem('pageName', digitalData.page.pageInfo.pageName);

const form = document.getElementById('sampleForm');
const nameInput = document.getElementById('nameInput');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    sessionStorage.setItem('inputValue', nameInput.value);

    // console.log('code - Page Name:', sessionStorage.getItem('pageName'));
    // console.log('code - Input Value:', sessionStorage.getItem('inputValue'));

    document.dispatchEvent(new CustomEvent('formSubmit'));
})

// console.log('code - Page Name:', sessionStorage.getItem('pageName'));
// console.log('code - Input Value:', sessionStorage.getItem('inputValue'));