import { useEffect, useState, useMemo, useRef } from "react";
import axios from "axios";
import NavManager from "../NavManager/NavManager";
import "./Manage.css";

function Manage() {
  const [apartments, setApartments] = useState([]);
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [interestedLeads, setInterestedLeads] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [originalForm, setOriginalForm] = useState({});
  const [lockedId, setLockedId] = useState(null);

  const saveTimeout = useRef(null);

  const [filters, setFilters] = useState({
    maxPrice: "",
    minPrice: "",
    rooms: "",
    floor: "",
    status: "",
    priceRange: ""
  });

  useEffect(() => {
    loadApartments();
  }, []);

  const loadApartments = async () => {
    try {
      const res = await axios.get(
        "https://localhost:7199/api/Appartment/getallAppartments"
      );
      setApartments(res.data);
    } catch (err) {
      console.error("loadApartments error:", err);
    }
  };

  const startEdit = (apt) => {
    if (lockedId && lockedId !== apt.id) return;

    setLockedId(apt.id);

    const form = {
      floor: apt.floor,
      numOfRooms: apt.numOfRooms,
      price: apt.price,
      status: apt.status
    };

    setEditingId(apt.id);
    setEditForm(form);
    setOriginalForm(form);
  };

  const cancelEdit = () => {
    setLockedId(null);
    setEditingId(null);
    setEditForm({});
    setOriginalForm({});
  };

  // ✔️ autosave יציב (debounce נכון)
  useEffect(() => {
    if (!editingId) return;

    if (saveTimeout.current) {
      clearTimeout(saveTimeout.current);
    }

    saveTimeout.current = setTimeout(async () => {
      const hasChanges =
        editingId &&
        JSON.stringify(editForm) !== JSON.stringify(originalForm);

      if (!hasChanges) return;

      try {
        await axios.put(
          `https://localhost:7199/api/Appartment/update/${editingId}`,
          editForm
        );

        loadApartments();
      } catch (err) {
        console.error("autosave error:", err);
      }
    }, 700);

    return () => clearTimeout(saveTimeout.current);
  }, [editForm, editingId, originalForm]);

  const isChanged = (key) =>
    JSON.stringify(editForm[key]) !== JSON.stringify(originalForm[key]);

  const filtered = useMemo(() => {
    return apartments.filter((a) => {
      if (filters.status && a.status !== filters.status) return false;
      if (filters.maxPrice && a.price > filters.maxPrice) return false;
      if (filters.minPrice && a.price < filters.minPrice) return false;
      if (filters.rooms && a.numOfRooms !== Number(filters.rooms))
        return false;
      if (filters.floor && a.floor !== Number(filters.floor)) return false;

      if (filters.priceRange) {
        const [min, max] = filters.priceRange.split("-").map(Number);
        if (a.price < min || a.price > max) return false;
      }

      return true;
    });
  }, [apartments, filters]);

  const openApartment = async (apt) => {
    setSelectedApartment(apt);
    setShowModal(true);

    try {
      const res = await axios.get(
        "https://localhost:7199/api/Leads/GetAllLeadOfCurrentAppartments",
        { params: { appartmentId: apt.id } }
      );

      setInterestedLeads(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const convertToBuyer = async (lead) => {
    await axios.put("https://localhost:7199/api/BuyerDetails/AddBuyer", {
      leadId: lead.id,
      appartmentId: selectedApartment.id
    });

    await axios.put("https://localhost:7199/api/Appartment/markAsSold", {
      id: selectedApartment.id
    });

    setShowModal(false);
    loadApartments();
  };

  const updateApartmentStatus = (aptId, newStatus) => {
    axios
      .put("https://localhost:7199/api/Appartment/updateStatus", {
        id: aptId,
        status: newStatus
      })
      .then(loadApartments)
      .catch(console.error);
  };

  const addNewApartment = () => {
    console.log("הוספת דירה חדשה");
  };

  return (
    <div className="apartments-page">
      <header>
        <h1>ניהול דירות</h1>
        <NavManager />
      </header>

      <hr></hr>
      
      <div className="projects-grid">
        {filtered.map((apt) => (
          <div key={apt.id} className="project-card small-card">
            {editingId === apt.id ? (
              <div onClick={(e) => e.stopPropagation()}>
                <input
                  value={editForm.floor || ""}
                  onChange={(e) =>
                    setEditForm((f) => ({
                      ...f,
                      floor: Number(e.target.value)
                    }))
                  }
                />

                <input
                  value={editForm.numOfRooms || ""}
                  onChange={(e) =>
                    setEditForm((f) => ({
                      ...f,
                      numOfRooms: Number(e.target.value)
                    }))
                  }
                />

                <input
                  value={editForm.price || ""}
                  onChange={(e) =>
                    setEditForm((f) => ({
                      ...f,
                      price: Number(e.target.value)
                    }))
                  }
                />

                <button onClick={cancelEdit}>סיום עריכה</button>
              </div>
            ) : (
              <div onClick={() => openApartment(apt)}>
                <div className="project-overlay">
                  <h3>דירה {apt.id}</h3>
                  <p>קומה: {apt.floor}</p>
                  <p>חדרים: {apt.numOfRooms}</p>
                  <p>₪ {apt.price}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startEdit(apt);
                  }}
                >
                  עריכה
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>מתעניינים</h2>

            {interestedLeads.map((lead) => (
              <div key={lead.id}>
                <p>
                  {lead.firstName} {lead.lastName}
                </p>
                <button onClick={() => convertToBuyer(lead)}>
                  הפוך ללקוח
                </button>
              </div>
            ))}

            <button onClick={() => setShowModal(false)}>סגור</button>
          </div>
        </div>
      )}

      <div className="management-actions">
        <button onClick={addNewApartment}>הוספת דירה חדשה</button>
      </div>
    </div>
  );
}

export default Manage;
