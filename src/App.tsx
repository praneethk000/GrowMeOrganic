// import React, { useState, useEffect } from 'react';
// import type { DataTableSelectionMultipleChangeEvent, DataTableSelectAllChangeEvent } from 'primereact/datatable';
// import { DataTable } from 'primereact/datatable';
// import { Column } from 'primereact/column';
// import axios from 'axios';

// interface Artwork {
//   id:number;
//   title: string;
//   artist_title: string;
//   date_display: string;
//   medium_display: string;
// }

// export default function LazyLoadDemo() {
//     const [loading, setLoading] = useState(false);
//     const [totalRecords, setTotalRecords] = useState(0);
//     const [customers, setCustomers] = useState<Artwork[]>([]);
//     const [selectAll, setSelectAll] = useState(false);
//     const [selectedCustomers, setSelectedCustomers] = useState<Artwork[]>([]);

//     useEffect(() => {
//         const fetchData = async () =>{
//           setLoading(true);
//           try{
//             const response = await axios.get("https://api.artic.edu/api/v1/artworks?page=1")
//             setCustomers(response.data.data);
//             setTotalRecords(response.data.data.length);
//           }
//           catch(err){
//             console.error(err);
//           }
//           finally{
//             setLoading(false);
//           }
//         }
//         fetchData();
//     }, []);


//     const onSelectionChange = (event: DataTableSelectionMultipleChangeEvent) => {
//         setSelectedCustomers(event.value as Artwork[]);
//         setSelectAll(event.value.length === totalRecords);
//     };

//     const onSelectAllChange = (event: DataTableSelectAllChangeEvent) => {
//         const checked = event.checked;

//         if (checked) {
//                 setSelectAll(true);
//                 setSelectedCustomers(customers);
//         } else {
//             setSelectAll(false);
//             setSelectedCustomers([]);
//         }
//     };

//     return (
//         <div className="card">
//             <DataTable 
//                     value={customers} 
//                     dataKey="id" 
//                     paginator 
//                     rows={10}
//                     loading={loading} 
//                     tableStyle={{ minWidth: '75rem' }}
//                     selection={selectedCustomers} 
//                     onSelectionChange={onSelectionChange} 

//                     onSelectAllChange={onSelectAllChange}>
//                 <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
//                 <Column field="id" header="ID"/>
//                 <Column field="title" header="Title" />
//                 <Column field="artist_title" header="Artist" />
//                 <Column field="date_display" header="Date" />
//                 <Column field="medium_display" header="Medium"/>
//             </DataTable>
//         </div>
//     );
// }





// import { useState, useEffect } from 'react';
// import { DataTable } from 'primereact/datatable';
// import type { DataTableSelectionMultipleChangeEvent, DataTablePageEvent } from 'primereact/datatable';
// import { Column } from 'primereact/column';
// import axios from 'axios';

// interface Artwork {
//     id: number;
//     title: string;
//     artist_title: string;
//     date_display: string;
//     medium_display: string;
// }

// export default function ArtworksTable() {
//     const [loading, setLoading] = useState(false);
//     const [totalRecords, setTotalRecords] = useState(0);
//     const [artworks, setArtworks] = useState<Artwork[]>([]);
//     const [selectedArtworks, setSelectedArtworks] = useState<Artwork[]>([]);
//     const [page, setPage] = useState(1);
//     const [first, setFirst] = useState(0);
//     const rows = 10;

//     useEffect(() => {
//         const fetchData = async () => {
//             setLoading(true);
//             try {
//                 const response = await axios.get(`https://api.artic.edu/api/v1/artworks?page=${page}&limit=${rows}`);
//                 setArtworks(response.data.data);
//                 setTotalRecords(response.data.pagination.total);
//             } catch (err) {
//                 console.error(err);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchData();
//     }, [page]);

//     const onPage = (event: DataTablePageEvent) => {
//         setFirst(event.first ?? 0);
//         setPage((event.page ?? 0) + 1); // DataTable is 0-based, API is 1-based
//     };

//     return (
//         <div className="card">
//             <DataTable
//                 value={artworks}
//                 dataKey="id"
//                 paginator
//                 rows={rows}
//                 first={first}
//                 totalRecords={totalRecords}
//                 onPage={onPage}
//                 loading={loading}
//                 tableStyle={{ minWidth: '75rem' }}
//                 selection={selectedArtworks}
//                 onSelectionChange={(e: DataTableSelectionMultipleChangeEvent<Artwork[]>) => setSelectedArtworks(e.value as Artwork[])}
//                 selectionMode="multiple"
//             >
//                 <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
//                 <Column field="id" header="ID" />
//                 <Column field="title" header="Title" />
//                 <Column field="artist_title" header="Artist" />
//                 <Column field="date_display" header="Date" />
//                 <Column field="medium_display" header="Medium" />
//             </DataTable>
//         </div>
//     );
// }

import { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import type { DataTableSelectionMultipleChangeEvent, DataTablePageEvent } from 'primereact/datatable';
import { Column } from 'primereact/column';
import axios from 'axios';

interface Artwork {
    id: number;
    title: string;
    artist_title: string;
    date_display: string;
    medium_display: string;
}

export default function ArtworksTable() {
    const [loading, setLoading] = useState(false);
    const [totalRecords, setTotalRecords] = useState(0);
    const [artworks, setArtworks] = useState<Artwork[]>([]);
    const [selectedArtworks, setSelectedArtworks] = useState<Artwork[]>([]);
    const [first, setFirst] = useState(0);
    const rows = 12;

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const currentPage = Math.floor(first / rows) + 1;

                const response = await axios.get(
                    `https://api.artic.edu/api/v1/artworks?page=${currentPage}&limit=${rows}`
                );

                console.log('API Response:', response.data.pagination);
                console.log(response.data.data);
                setArtworks(response.data.data);
                setTotalRecords(response.data.pagination.total);
            } catch (err) {
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [first, rows]);

    const onPage = (event: DataTablePageEvent) => {
        console.log('Page event:', event);
        setFirst(event.first ?? 0);
    };

    return (
        <div style={{ minHeight: '100vh', padding: '2rem', backgroundColor: '#f5f5f5' }}>
            <style>{`
                .table .p-datatable-thead > tr > th {
                    background: #ffffff;
                    color: #333333;
                    font-weight: bold;
                    border-bottom: 2px solid #dee2e6;
                }
                
                .table .p-datatable-tbody > tr > td {
                    color: #333333;
                    background: #ffffff;
                    border-bottom: 1px solid #dee2e6;
                }
                
                .table .p-paginator {
                    background: #ffffff;
                    color: #333333;
                    border-top: 1px solid #dee2e6;
                }
                
                .simple-table .p-row-toggler {
                    display: none;
                }
            `}</style>

            <div style={{
                width: '100%',
                margin: '2rem auto',
                background: 'white',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                overflow: 'hidden'
            }}>
                <DataTable
                    value={artworks}
                    dataKey="id"
                    paginator
                    rows={rows}
                    first={first}
                    totalRecords={totalRecords}
                    onPage={onPage}
                    loading={loading}
                    lazy
                    className="table"
                    selection={selectedArtworks}
                    onSelectionChange={(e: DataTableSelectionMultipleChangeEvent<Artwork[]>) =>
                        setSelectedArtworks(e.value as Artwork[])
                    }
                    selectionMode="multiple"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
                >
                    <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
                    <Column field="id" header="ID" />
                    <Column field="title" header="Title" />
                    <Column field="artist_title" header="Artist" />
                    <Column field="date_display" header="Date" />
                    <Column field="medium_display" header="Medium" />
                </DataTable>
            </div>
        </div>
    );
}