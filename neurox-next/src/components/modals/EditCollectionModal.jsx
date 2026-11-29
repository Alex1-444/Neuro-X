"use client";

import { useEffect, useRef, useState } from "react";
import { X, Pencil } from "lucide-react";
import { useCollections } from "@/context/collectionContext";
import styles from "./EditCollectionModal.module.css";

export default function EditCollectionModal({ isOpen, collection, onClose }) {
  const { updateCollection, updateCollectionImg } = useCollections();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [previewImg, setPreviewImg] = useState("");

  const fileInputRef = useRef(null);

  // 👇 Sincroniza el estado local cada vez que se abre el modal
  useEffect(() => {
    if (isOpen && collection) {
      setName(collection.name || "");
      setDescription(collection.description || "");
      setPreviewImg(collection.img || "");
    }
  }, [isOpen, collection]);

  // 👇 Cierra con la tecla Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !collection) return null;

  const handleImageClick = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Por favor selecciona un archivo de imagen.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPreviewImg(reader.result); // 👈 solo preview local
      if (fileInputRef.current) fileInputRef.current.value = "";
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    // 1. Guardamos nombre + descripción
    updateCollection(collection.id, {
      name: name.trim() || collection.name,
      description: description.trim(),
    });

    // 2. Si cambió la imagen, la guardamos también
    if (previewImg && previewImg !== collection.img) {
      updateCollectionImg(collection.id, previewImg);
    }

    onClose();
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()} // 👈 evita cerrar al click interno
        role="dialog"
        aria-modal="true"
        aria-label="Editar información de la colección"
      >
        <button
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Cerrar"
        >
          <X size={22} />
        </button>

        <h2 className={styles.title}>Editar Información</h2>

        {/* 👇 Imagen con overlay para cambiar foto */}
        <div
          className={styles.imageWrapper}
          onClick={handleImageClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleImageClick();
          }}
          aria-label="Cambiar foto de la colección"
        >
          {/* Solo renderiza el img si hay una imagen válida */}
          {previewImg ? (
            <img
              key={previewImg}
              src={previewImg}
              alt={name}
              className={styles.image}
            />
          ) : (
            <div className={styles.imagePlaceholder} aria-hidden="true">
              <Pencil size={28} strokeWidth={1.7} />
            </div>
          )}

          <div className={styles.imageOverlay} aria-hidden="true">
            <Pencil size={28} strokeWidth={1.7} />
            <span>Cambiar foto</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            hidden
          />
        </div>

        {/* 👇 Nombre */}
        <label className={styles.label}>
          Nombre
          <input
            className={styles.input}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre de la colección"
            maxLength={60}
          />
        </label>

        {/* 👇 Descripción */}
        <label className={styles.label}>
          Descripción
          <textarea
            className={styles.textarea}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Añade una pequeña descripción..."
            maxLength={200}
            rows={3}
          />
        </label>

        <div className={styles.actions}>
          <button className={styles.cancelButton} onClick={onClose}>
            Cancelar
          </button>
          <button className={styles.saveButton} onClick={handleSave}>
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}
