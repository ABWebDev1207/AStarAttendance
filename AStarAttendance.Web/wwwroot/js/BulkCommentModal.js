
let modalBulkComment = $("#action-modal-bulk-comment");
let modalBulkButton = $('#IsComment');

$('#bulkCommentModal').on('show.bs.modal', function (event) {
    let modal = $(this)
    modal.find('#action-modal-bulk-comment').val('');
    modal.find('#modal-confirm-bulk-comment').prop('checked', false);
    $('#BulkCommentLoadingSpinner').hide();
});

modalBulkComment.keyup(function () {
    if (modalBulkComment.val().length === 0 || $.trim(modalBulkComment.val()) === '' || !$('#modal-confirm-bulk-comment').is(':checked')) {
        modalBulkButton.attr('Disabled', 'disabled');
    } else {
        modalBulkButton.removeAttr('Disabled');
    }
});

$('#modal-confirm-bulk-comment').on('click', function () {
    if ($('#modal-confirm-bulk-comment').is(':checked') && $('#action-modal-bulk-comment').val() != "") {
        $('#bulkCommentModal').find('#IsComment').removeAttr('Disabled');
    } else {
        $('#bulkCommentModal').find('#IsComment').attr('Disabled', 'disabled');
    }
})

$('#action-modal-bulk-comment').on('click', function () {

    if ($.trim(modalBulkComment.val()) !== '' && $('#modal-confirm-bulk-comment').is(':checked')) {
        $('#bulkCommentModal').find('#IsComment').removeAttr('Disabled');
    } else {
        $('#bulkCommentModal').find('#IsComment').attr('Disabled', 'disabled');
    }
})

function handleConfirmBulkComment() {
    if ($('#modal-confirm-bulk-comment').is(':checked') && $('#action-modal-bulk-comment').val().length != 0) {
        $('#bulkCommentModal').find('#IsComment').removeAttr('Disabled');
    } else {
        $('#bulkCommentModal').find('#IsComment').attr('Disabled', 'disabled');
    }
}
function disableButtonsWhileLoading() {
    $('#bulkCommentModal').find('#IsComment').attr('Disabled', 'disabled');
    $('#bulkCommentModal').find('#action-bulk-modal-cancel-button').attr('Disabled', 'disabled');
    $('#bulkCommentModal').find('#modal-confirm-bulk-comment').attr('Disabled', 'disabled');
    $('#bulkCommentModal').find('#action-modal-bulk-comment').attr('Readonly', 'readonly');
    $('#bulkCommentModal').find('.close').attr('Disabled', 'disabled');
    $('#BulkCommentLoadingSpinner').show(); 
    $('#bulkCommentModal').find('#action-modal-bulk-comment').attr('Disabled', 'disabled');
}
