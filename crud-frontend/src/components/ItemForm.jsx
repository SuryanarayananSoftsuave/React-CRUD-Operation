import { useState } from "react";

const skillOptions = ["JavaScript", "Python", "React", "Node.js", "MongoDB", "SQL"];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  age: "",
  gender: "",
  skills: [],
  bio: "",
  is_active: false,
};

function ItemForm({ onSubmit, initialData, buttonText }) {
  const [form, setForm] = useState(initialData || emptyForm);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox" && name === "is_active") {
      setForm({ ...form, is_active: checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function handleSkillChange(skill) {
    const updated = form.skills.includes(skill)
      ? form.skills.filter((s) => s !== skill)
      : [...form.skills, skill];
    setForm({ ...form, skills: updated });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.phone || !form.age || !form.gender) {
      setError("Please fill all required fields");
      return;
    }

    try {
      await onSubmit({ ...form, age: Number(form.age) });
      if (!initialData) {
        setForm(emptyForm);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label>Name *</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter full name"
        />
      </div>

      <div className="form-group">
        <label>Email *</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email address"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Phone *</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>
        <div className="form-group">
          <label>Age *</label>
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Age"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Gender *</label>
        <div className="radio-group">
          {["Male", "Female", "Other"].map((g) => (
            <label key={g} className="radio-label">
              <input
                type="radio"
                name="gender"
                value={g}
                checked={form.gender === g}
                onChange={handleChange}
              />
              {g}
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Skills</label>
        <div className="checkbox-group">
          {skillOptions.map((skill) => (
            <label key={skill} className="checkbox-label">
              <input
                type="checkbox"
                checked={form.skills.includes(skill)}
                onChange={() => handleSkillChange(skill)}
              />
              {skill}
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Bio</label>
        <textarea
          name="bio"
          value={form.bio}
          onChange={handleChange}
          placeholder="Tell something about yourself..."
          rows={3}
        />
      </div>

      <div className="form-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="is_active"
            checked={form.is_active}
            onChange={handleChange}
          />
          Active
        </label>
      </div>

      <button type="submit" className="btn-submit">
        {buttonText || "Submit"}
      </button>
    </form>
  );
}

export default ItemForm;
