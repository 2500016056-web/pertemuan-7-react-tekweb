import './App.css';

function Latihan() {
  // --- Expression ---
  const mataKuliah = "Teknologi Web";
  const sks = 3;
  const nilaiUTS = 85;
  const nilaiUAS = 90;

  // --- Conditional Rendering ---
  const rataRata = (nilaiUTS + nilaiUAS) / 2;
  const lulus = rataRata >= 60;

  // --- List Rendering ---
  const mahasiswa = [
    { id: 1, nama: "Andi", nilai: 88 },
    { id: 2, nama: "Budi", nilai: 75 },
    { id: 3, nama: "Citra", nilai: 92 },
    { id: 4, nama: "Diana", nilai: 58 },
  ];

  return (
    <div className="latihan-container">
      <h1 className="latihan-title">Latihan JSX</h1>

      {/* 1. Expressions */}
      <section className="latihan-card">
        <h2 className="section-title">1. Expression dalam JSX</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Mata Kuliah</span>
            <span className="info-value">{mataKuliah} ({sks} SKS)</span>
          </div>
          <div className="info-item">
            <span className="info-label">Nilai UTS</span>
            <span className="info-value">{nilaiUTS}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Nilai UAS</span>
            <span className="info-value">{nilaiUAS}</span>
          </div>
          <div className="info-item highlight">
            <span className="info-label">Rata-rata</span>
            <span className="info-value">{rataRata.toFixed(1)}</span>
          </div>
        </div>
      </section>

      {/* 2. Conditional Rendering */}
      <section className="latihan-card">
        <h2 className="section-title">2. Conditional Rendering</h2>
        <div className={`status-box ${lulus ? 'status-pass' : 'status-fail'}`}>
          <p className="status-text">
            Status: <span>{lulus ? 'LULUS' : 'TIDAK LULUS'}</span>
          </p>
          {rataRata >= 85 && (
            <p className="status-note">Selamat! Anda mendapat nilai A.</p>
          )}
        </div>
      </section>

      {/* 3. List Rendering */}
      <section className="latihan-card">
        <h2 className="section-title">3. List Rendering</h2>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>Nilai</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mahasiswa.map((mhs) => {
                const isLulus = mhs.nilai >= 60;
                return (
                  <tr key={mhs.id}>
                    <td className="text-muted">{mhs.id}</td>
                    <td className="font-medium">{mhs.nama}</td>
                    <td className="tabular-nums">{mhs.nilai}</td>
                    <td>
                      <span className={`badge ${isLulus ? 'badge-success' : 'badge-danger'}`}>
                        {isLulus ? "Lulus" : "Tidak Lulus"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Latihan;