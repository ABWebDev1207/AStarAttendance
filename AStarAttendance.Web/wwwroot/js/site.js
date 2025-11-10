// Please see documentation at https://docs.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

let getFileNameFromContentDispostionHeader = function (header, defaultName) {
    let fileName = defaultName;

    if (header) {
        let contentDispostion = header.split(';');
        const fileNameToken = "filename*=UTF-8''";


        for (let headerValue of contentDispostion) {
            if (headerValue.trim().indexOf(fileNameToken) === 0) {
                fileName = decodeURIComponent(headerValue.trim().replace(fileNameToken, ''));
                break;
            }
        }
    }

    return fileName;
};


let generateAndDownloadLetters = function (form, formHTMLElement, generateLettersButton, loadingSpinnerModal, generateLettersErrorModal) {

    loadingSpinnerModal.modal('show');
    generateLettersButton.attr('Disabled', 'disabled');

    let formData = new FormData(formHTMLElement);

    fetch(form.attr('action'), {
        headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
        credentials: 'include',
        method: 'POST',
        body: new URLSearchParams(formData),
    })
        .then(async response => ({
                fileName: getFileNameFromContentDispostionHeader(response.headers.get('content-disposition'), 'GeneratedLetters.zip'),
                blob: await response.blob(),
                success: response.ok
            }))                   
        .then(resObj => {
            if (!resObj.success) {
                throw new Error('Error generating letters.')

            } else {
                const newBlob = new Blob([resObj.blob], { type: 'application/zip' });

                if (window.navigator && window.navigator.msSaveOrOpenBlob) {
                    // MS Edge or IE workaround.
                    window.navigator.msSaveOrOpenBlob(newBlob);
                } else {
                    // For other browsers: create a link pointing to the ObjectURL containing the blob.
                    const objUrl = window.URL.createObjectURL(newBlob);

                    let link = document.createElement('a');
                    link.href = objUrl;
                    link.download = resObj.fileName;
                    link.click();

                    // For Firefox it is necessary to delay revoking the ObjectURL.
                    setTimeout(() => { window.URL.revokeObjectURL(objUrl); location.reload(); }, 250);
                }                
            }
        })
        .catch(error => {
            generateLettersButton.removeAttr('Disabled');

            loadingSpinnerModal.modal('hide')
            loadingSpinnerModal.removeClass("in");
            loadingSpinnerModal.hide();

            generateLettersErrorModal.modal('show')
        });
}