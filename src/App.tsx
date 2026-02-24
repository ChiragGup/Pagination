import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useEffect, useState } from "react";

function App() {
  const [work, setWork] = useState<any[]>([]);
  const [load, setLoad] = useState(false);
  const [Records, setRecords] = useState(0);
  const [first, setFirst] = useState(0);


  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const [selectCount, setSelectCount] = useState<number>(0);

  const rows = 10;

 
  const currentPageSelectedRows = work.filter((row) =>
    selectedIds.includes(row.id)
  );

  const fetchData = async (page: number) => {
    try {
      setLoad(true);

      const res = await fetch(
        `https://api.artic.edu/api/v1/artworks?page=${page}&limit=${rows}`
      );

      const data = await res.json();

      setWork(data.data);
      setRecords(data.pagination.total);
    } catch (error) {
      console.log(error);
    } finally {
      setLoad(false);
    }
  };

  useEffect(() => {
    fetchData(1);
  }, []);

  const onPageChange = (event: any) => {
    setFirst(event.first);
    const page = event.page + 1;
    fetchData(page);
  };

 
  const handleSelectRows = () => {
    if (selectCount <= 0) return;

    const rowsToSelect = work.slice(0, selectCount);
    const newIds = rowsToSelect.map((row) => row.id);

    const merged = Array.from(new Set([...selectedIds, ...newIds]));
    setSelectedIds(merged);
  };

  return (
    <div style={{ padding: "2rem" }}>
      
      
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="number"
          placeholder="Enter number of rows"
          value={selectCount}
          onChange={(e) => setSelectCount(Number(e.target.value))}
          style={{ marginRight: "10px" }}
        />
        <button style={{color: "white"}} onClick={handleSelectRows}>Select Rows</button>
      </div>

      <DataTable
        value={work}
        loading={load}
        paginator
        rows={rows}
        totalRecords={Records}
        first={first}
        onPage={onPageChange}
        lazy
        selection={currentPageSelectedRows}
        onSelectionChange={(e) => {
          const selectedOnPage = e.value;

          const selectedOnPageIds = selectedOnPage.map(
            (row: any) => row.id
          );

          const otherPageIds = selectedIds.filter(
            (id) => !work.some((row) => row.id === id)
          );

          setSelectedIds([...otherPageIds, ...selectedOnPageIds]);
        }}
        dataKey="id"
      >
        <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Place of Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start Date" />
        <Column field="date_end" header="End Date" />
      </DataTable>
    </div>
  );
}

export default App;