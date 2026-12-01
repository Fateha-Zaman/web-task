const form = document.querySelector('#entry-form');
const tableRows = document.querySelector('#table-rows');

const storageKey = 's10-contact-submissions';

// FORM CODE
if (form) {

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const rowData = {};

        for (const [key, value] of formData.entries()) {
            rowData[key] = value;
        }

        // Generate UTC timestamp
        rowData.submittedAt = new Date().toISOString();

        // Get existing submissions
        const savedRows = JSON.parse(
            localStorage.getItem(storageKey) || '[]'
        );

        // Save new submission
        savedRows.push(rowData);

        localStorage.setItem(storageKey, JSON.stringify(savedRows));

        // Reset form
        form.reset();

        // Show thank you message
        document.querySelector('#form-status').textContent =
            'Thank you for your message!';

        form.querySelector('input[name="name"]').focus();
    });
}


// TABLE CODE
if (tableRows) {

    // Load saved submissions
    const savedRows = JSON.parse(
        localStorage.getItem(storageKey) || '[]'
    );

    savedRows.forEach(data => addRow(data));

    // Clear Table button
    const clearButton = document.querySelector('#clear-table');

    if (clearButton) {
        clearButton.addEventListener('click', () => {

            localStorage.removeItem(storageKey);

            tableRows.innerHTML = '';
        });
    }
}


// Add data to table
function addRow(data) {

    const row = document.createElement('tr');

    const columns = tableRows.closest('table')
        .querySelectorAll('thead th[data-field]');

    for (const column of columns) {

        const fieldName = column.dataset.field;

        const cell = document.createElement('td');

        cell.textContent = data[fieldName] || '';

        row.appendChild(cell);
    }

    tableRows.appendChild(row);
}