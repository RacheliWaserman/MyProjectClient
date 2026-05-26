import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./Calendar.css";
import NavManager from "../NavManager/NavManager";

////////////
// 
////////////////////

const monthNames = [
  "ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני",
  "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"
];

const formatDateLocal = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const Calendar = () => {

  const [currentDate] = useState(new Date());
  const [displayMonth, setDisplayMonth] = useState(new Date().getMonth());
  const [displayYear, setDisplayYear] = useState(new Date().getFullYear());

  const [events, setEvents] = useState([]);

  const [leads, setLeads] = useState([]);
  const [buyers, setBuyers] = useState([]);
  const [managers, setManagers] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [isEdit, setIsEdit] = useState(false);

  const [showParticipantsModal, setShowParticipantsModal] = useState(false);
  const [showOtherModal, setShowOtherModal] = useState(false);

  const [participantSearch, setParticipantSearch] = useState("");

  const [loading, setLoading] = useState(false);

  const emptyMeeting = {
    id: null,
    type: "meeting",
    title: "פגישה",
    participantType: "",
    participantId: "",
    participantName: "",
    participantEmail: "",
    participantPhone: "",
    notes: "",
    date: "",
    time: ""
  };

  const [modalData, setModalData] = useState(emptyMeeting);

  useEffect(() => {
    fetchParticipants();
  }, []);

 useEffect(() => {
  if (leads.length && buyers.length && managers.length) {
    fetchMeetings();
  }
}, [leads, buyers, managers]);

  // ===============================
  // משתתפים
  // ===============================

  const fetchParticipants = async () => {

    try {

      const leadsRes = await axios.get(
        "https://localhost:7199/api/LeadDetails/getAllLeadsDetails"
      );

      setLeads(
        leadsRes.data.map(item => ({
          id: item.id,
          name: `${item.firstName} ${item.lastName}`,
          email: item.email,
          phone: item.phone,
          type: "lead"
        }))
      );

    } catch (e) {
      console.error("LEADS ERROR", e);
    }

    try {

      const buyersRes = await axios.get(
        "https://localhost:7199/api/BuyerDetails/getAllBuyerDetails"
      );

      setBuyers(
        buyersRes.data.map(item => ({
          id: item.id,
          name: `${item.firstName} ${item.lastName}`,
          email: item.email,
          phone: item.phone,
          type: "buyer"
        }))
      );

    } catch (e) {
      console.error("BUYERS ERROR", e);
    }

    try {

      const managersRes = await axios.get(
        "https://localhost:7199/api/Manager/GetManagersExist"
      );

      setManagers(
        managersRes.data.map(item => ({
          id: item.id,
          name: item.name,
          email: item.email,
          phone: item.phone,
          type: "manager"
        }))
      );

    } catch (e) {
      console.error("MANAGERS ERROR", e);
    }
  };

  // ===============================
  // כל המשתתפים
  // ===============================

  const allParticipants = useMemo(() => [
    ...leads,
    ...buyers,
    ...managers
  ], [leads, buyers, managers]);

  // ===============================
  // שליפת פגישות
  // ===============================

  const fetchMeetings = async () => {
    try {
      setLoading(true); // ⭐ חדש

      const res = await axios.get(
        "https://localhost:7199/api/Meetings/GetAllMeetings"
      );

      const mappedMeetings = res.data.map(m => {

        const participant =
          allParticipants.find(
            p => String(p.id) === String(m.participantId)
          );

        return {
          id: m.id,
          type: "meeting",
          title: participant?.name || "פגישה",
          participantType: participant?.type || "",
          participantId: m.participantId,
          participantName: participant?.name || "",
          participantEmail: participant?.email || "",
          participantPhone: participant?.phone || "",
          notes: m.description || "",
      date: m.date
  ? formatDateLocal(new Date(m.date))
  : "",
          time: m.time?.substring(0, 5) || "",
          participant
        };
      });

      setEvents(mappedMeetings);

    } catch (e) {
      console.error("MEETINGS ERROR", e);
    } finally {
      setLoading(false); // ⭐ חדש
    }
  };


  // ===============================
  // חיפוש משתתפים
  // ===============================

  const filteredParticipants = useMemo(() => {

    return allParticipants.filter(p =>
      `${p.name} ${p.email} ${p.phone}`
        .toLowerCase()
        .includes(participantSearch.toLowerCase())
    );

  }, [allParticipants, participantSearch]);

  // ===============================
  // בחירת משתתף
  // ===============================

  const selectParticipant = (p) => {

    setModalData({
      ...modalData,
      participantType: p.type,
      participantId: String(p.id),
      participantName: p.name,
      participantEmail: p.email,
      participantPhone: p.phone
    });

    setShowParticipantsModal(false);
  };

  // ===============================
  // פתיחת מודלים
  // ===============================

  const openCreateModal = (date = "") => {

    setIsEdit(false);

    setModalData({
      ...emptyMeeting,
      date
    });

    setModalType("meeting");
    setShowModal(true);
  };

  const openViewModal = (eventData) => {

    setModalData(eventData);
    setModalType("view");
    setShowModal(true);
  };

  // ===============================
  // סגירת מודל
  // ===============================

  const closeModal = () => {

    setShowModal(false);
    setModalType("");

    setModalData(emptyMeeting);

    setIsEdit(false);

    setShowParticipantsModal(false);
    setShowOtherModal(false);

    setParticipantSearch("");
  };


  // ===============================
  // מחשוב “משימות היום”
  // ===============================
  const todayStr = formatDateLocal(new Date());

  const todayEvents = useMemo(() => {
    return events.filter(e => e.date === todayStr);
  }, [events, todayStr]);


 // ===============================
  // שמירה
  // ===============================
  const handleSave = async () => {

    if (
      !modalData.date ||
      !modalData.time ||
      !modalData.participantId
    )
      return;

    try {

      // ===========================
      // UPDATE
      // ===========================
      if (isEdit) {

        const meetingToServer = {
          id: modalData.id,
          date: modalData.date,
          time: modalData.time + ":00",
          participantId: String(modalData.participantId),
          location: modalData.participantName || "",
          description: modalData.notes || ""
        };

        await axios.put(
          "https://localhost:7199/api/Meetings/UpdateMeeting",
          meetingToServer
        );

         await fetchMeetings(); 

      }

      // ===========================
      // CREATE
      // ===========================
      else {

        const createMeeting = {
          date: modalData.date,
          time: modalData.time + ":00",
          participantId: String(modalData.participantId),
          location: modalData.participantName || "",
          description: modalData.notes || ""
        };

        console.log(createMeeting);

        await axios.post(
          "https://localhost:7199/api/Meetings/AddMeeting",
          createMeeting
        );

        await fetchMeetings();
      }

      closeModal();

    } catch (err) {

      console.log(err.response?.data);

      console.error("SAVE ERROR", err);
    }
  };

  // ===============================
  // מחיקה
  // ===============================

  const handleDelete = async () => {

    try {

      console.log("ID:", modalData.id);

      const response = await axios.delete(
        `https://localhost:7199/api/Meetings/DeleteMeeting?id=${modalData.id}`
      );

      console.log(response);

      setEvents(prev =>
        prev.filter(ev => ev.id !== modalData.id)
      );

      closeModal();

    } catch (err) {

      console.log(err.response);

      console.log(err.response?.data);

      console.log(err.message);

      console.error("DELETE ERROR", err);
    }
  };

  // ===============================
  // עריכה
  // ===============================

  const handleEdit = () => {

    setIsEdit(true);
    setModalType("meeting");
  };

  // ===============================
  // לוח שנה
  // ===============================

  const daysInMonth = (m, y) =>
    new Date(y, m + 1, 0).getDate();

  const firstDayOfMonth = (m, y) =>
    new Date(y, m, 1).getDay();

  const prevMonth = () => {

    if (displayMonth === 0) {

      setDisplayMonth(11);
      setDisplayYear(y => y - 1);

    } else {

      setDisplayMonth(m => m - 1);
    }
  };

  const nextMonth = () => {

    if (displayMonth === 11) {

      setDisplayMonth(0);
      setDisplayYear(y => y + 1);

    } else {

      setDisplayMonth(m => m + 1);
    }
  };

  // ===============================
  // רינדור לוח
  // ===============================

  const renderCalendar = () => {

    const numDays = daysInMonth(displayMonth, displayYear);

    const firstDay = firstDayOfMonth(
      displayMonth,
      displayYear
    );

    const cells = [];

    for (let i = 0; i < firstDay; i++) {

      cells.push(
        <div
          key={`empty-${i}`}
          className="calendar-cell empty"
        />
      );
    }

    for (let day = 1; day <= numDays; day++) {

      const dateObj = new Date(
        displayYear,
        displayMonth,
        day
      );

    const dateString = formatDateLocal(dateObj);

      const dayEvents = events.filter(
        e => e.date === dateString
      );

      const eventCount = dayEvents.length;
      const hasManyEvents = eventCount >= 3;

      const isToday =
        dateObj.toDateString() ===
        currentDate.toDateString();

      cells.push(

        <div
          key={`day-${day}`}
          className={`calendar-cell ${isToday ? "today" : ""}`}
        >

          <div className="calendar-day">
            {day}

            {eventCount > 0 && (
              <span className="day-badge">
                {eventCount}
              </span>
            )}
          </div>

          <div className="calendar-events">

            {dayEvents.map((ev, index) => (

              <div
                key={`${ev.id}-${index}-${ev.date}-${ev.time}`}
                className="event-chip meeting"
                title={`${ev.time} - ${ev.participantName}`}
                onClick={() => openViewModal(ev)}
              >
                {ev.title}
              </div>

            ))}

          </div>

          <button
            className="add-button"
            onClick={() => openCreateModal(dateString)}
          >
            +
          </button>

        </div>
      );
    }


    return cells;
  };

  // ===============================
  // צבעים
  // ===============================

  const typeStyles = {

    lead: {
      bg: "#eef6ff",
      border: "#90caf9",
      accent: "#1e88e5"
    },

    buyer: {
      bg: "#eefaf2",
      border: "#81c784",
      accent: "#2e7d32"
    },

    manager: {
      bg: "#fff6e8",
      border: "#ffb74d",
      accent: "#ef6c00"
    }
  };

  // ===============================
  // JSX
  // ===============================

  return (

    <div>

      <NavManager />

      <div className="calendar-container">

        <div className="calendar-header">

          <button
            className="nav-button"
            onClick={prevMonth}
          >
            ‹
          </button>

          <h2>
            {monthNames[displayMonth]} {displayYear}
          </h2>

          <button
            className="nav-button"
            onClick={nextMonth}
          >
            ›
          </button>

        </div>

        <div className="calendar-grid">
          {renderCalendar()}
        </div>

        <button
          className="big-add-button"
          onClick={() => openCreateModal("")}
        >
          +
        </button>

        {showModal && (

          <div
            className="modal-overlay"
            onClick={closeModal}
          >

            <div
              className="modal"
              onClick={e => e.stopPropagation()}
              style={{
                maxHeight: "85vh",
                overflowY: "auto"
              }}
            >

              <h2>

                {modalType === "view"
                  ? "פרטי פגישה"
                  : isEdit
                    ? "עדכון פגישה"
                    : "קביעת פגישה"}

              </h2>

              {modalType === "view" ? (

                <div className="modal-content">

                  <p>
                    <b>משתתף:</b>
                    {" "}
                    {modalData.participantName}
                  </p>

                  <p>
                    <b>סוג:</b>
                    {" "}
                    {modalData.participantType}
                  </p>

                  <p>
                    <b>אימייל:</b>
                    {" "}
                    {modalData.participantEmail}
                  </p>

                  <p>
                    <b>טלפון:</b>
                    {" "}
                    {modalData.participantPhone}
                  </p>

                  <p>
                    <b>תאריך:</b>
                    {" "}
                    {modalData.date}
                  </p>

                  <p>
                    <b>שעה:</b>
                    {" "}
                    {modalData.time}
                  </p>

                  <p>
                    <b>הערות:</b>
                    {" "}
                    {modalData.notes}
                  </p>

                </div>

              ) : (

                <div className="modal-content">

                  <div className="input-group">

                    <label>תאריך</label>

                    <input
                      type="date"
                      value={modalData.date}
                      onChange={e =>
                        setModalData({
                          ...modalData,
                          date: e.target.value
                        })
                      }
                    />

                  </div>

                  <div className="input-group">

                    <label>שעה</label>

                    <input
                      type="time"
                      value={modalData.time}
                      onChange={e =>
                        setModalData({
                          ...modalData,
                          time: e.target.value
                        })
                      }
                    />

                  </div>

                  <div className="input-group">

                    <label>משתתף</label>

                    <button
                      className="manager-button"
                      onClick={() =>
                        setShowParticipantsModal(true)
                      }
                      style={{ width: "100%" }}
                    >

                      {modalData.participantName || "בחר משתתף"}

                    </button>

                  </div>

                  {modalData.participantName && (

                    <div className="input-group">

                      <p>{modalData.participantEmail}</p>

                      <p>{modalData.participantPhone}</p>

                    </div>

                  )}

                  <div className="input-group">

                    <label>הערות</label>

                    <input
                      value={modalData.notes}
                      onChange={e =>
                        setModalData({
                          ...modalData,
                          notes: e.target.value
                        })
                      }
                    />

                  </div>

                </div>

              )}

              <div className="modal-buttons">

                {modalType === "view" ? (

                  <>

                    <button onClick={handleEdit}>
                      עריכה
                    </button>

                    <button onClick={handleDelete}>
                      מחיקה
                    </button>

                    <button onClick={closeModal}>
                      סגור
                    </button>

                  </>

                ) : (

                  <>

                    <button onClick={handleSave}>
                      שמירה
                    </button>

                    <button onClick={closeModal}>
                      סגור
                    </button>

                  </>

                )}

              </div>

            </div>

          </div>

        )}

        {showParticipantsModal && (

          <div
            className="modal-overlay"
            onClick={() =>
              setShowParticipantsModal(false)
            }
          >

            <div
              className="modal"
              onClick={e => e.stopPropagation()}
              style={{
                maxHeight: "85vh",
                overflowY: "auto",
                padding: "20px"
              }}
            >

              <h2>בחירת משתתף</h2>

              <input
                type="text"
                placeholder="חיפוש לפי שם / מייל / טלפון"
                value={participantSearch}
                onChange={e =>
                  setParticipantSearch(e.target.value)
                }
                style={{
                  width: "100%",
                  marginBottom: 15,
                  padding: "8px",
                  borderRadius: 8
                }}
              />

              <div
                className="participants-list"
                style={{
                  maxHeight: "60vh",
                  overflowY: "auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px"
                }}
              >

                {filteredParticipants.map((p, index) => (

                  <div
                    key={`${p.type}-${p.id}-${index}`}
                    onClick={() => selectParticipant(p)}
                    style={{
                      position: "relative",
                      padding: "12px 12px 12px 16px",
                      borderRadius: "12px",
                      cursor: "pointer",
                      border: `1px solid ${typeStyles[p.type]?.border || "#ddd"}`,
                      background: typeStyles[p.type]?.bg || "#fff",
                      transition: "0.2s"
                    }}
                  >

                    <div style={{ fontWeight: "bold" }}>
                      {p.name}
                    </div>

                    <div>{p.email}</div>

                    <div>{p.phone}</div>

                    <small>{p.type}</small>

                  </div>

                ))}

              </div>

              <button
                className="back-button"
                style={{ marginTop: 15 }}
                onClick={() =>
                  setShowParticipantsModal(false)
                }
              >
                סגור
              </button>

            </div>

          </div>

        )}

      </div>

      <div className="calendar-sidebar">

        <h3>משימות היום</h3>

        {loading && <div className="mini-loader">טוען...</div>}

        {todayEvents.length === 0 ? (
          <div className="empty-day">אין פגישות היום 🎉</div>
        ) : (
          todayEvents.map(ev => (
            <div key={ev.id} className="today-event-card">
              <div className="time">{ev.time}</div>
              <div className="name">{ev.title}</div>
            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default Calendar;