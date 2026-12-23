/*! CardView Bootstrap 5 styling 1.1.2 for DataTables
 * Copyright (c) SpryMedia Ltd - https://datatables.net/license/plus
 */

import DataTable from 'datatables.net-bs';
import CardView from 'datatables.net-cardview';


Object.assign(DataTable.CardView.classes, {
	card: 'card dtcv-card',
	cardContent: 'card-body'
});

export default DataTable;

