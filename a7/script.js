const storageKey = 'a7-registrations';

const form = document.querySelector('#entry-form');
const tableRows = document.querySelector('#table-rows');
const clearButton = document.querySelector('#clear-table');

function getSavedRows() {
    return JSON.parse(localStorage.getItem(storageKey) || '[]');
}

// Registration form page
if (form) {

    const formStatus = document.querySelector('#form-status');

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const rowData = {};

        for (const [key, value] of formData.entries()) {
            rowData[key] = value;
        }

        rowData.submittedAt = new Date().toLocaleString();

        const savedRows = getSavedRows();
        savedRows.push(rowData);

        localStorage.setItem(storageKey, JSON.stringify(savedRows));

        formStatus.textContent = 'Registration saved successfully!';

        form.reset();
    });
}

// Registered users page
if (tableRows) {

    function addRow(data) {

        const row = document.createElement('tr');

        const columns = tableRows.closest('table')
            .querySelectorAll('thead th[data-field]');

        for (const column of columns) {

            const fieldName = column.dataset.field;
            const cell = document.createElement('td');

            if (fieldName !== 'password') {
                cell.textContent = data[fieldName] || '';
            }

            row.appendChild(cell);
        }

        tableRows.appendChild(row);
    }

    getSavedRows().forEach(data => addRow(data));

    if (clearButton) {

        clearButton.addEventListener('click', function () {

            localStorage.removeItem(storageKey);
            tableRows.innerHTML = '';

            document.querySelector('#table-status').textContent =
                'All saved registrations have been cleared.';
        });
    }
}