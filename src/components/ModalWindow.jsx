import React from "react";
import Modal from "react-modal";
import styled from "styled-components";
import CloseIcon from "./ModalWindow/CloseIcon";

const modalStyles = {
  content: {
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    border: "none",
    backgroundColor: "var(--modal-color)",
    borderRadius: "20px",
    width: "373px",
    height: "192px",
    padding: "24px 23px 28px 18px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  overlay: {
    backgroundColor: "var(--overlay-color)",
    zIndex: 999,
  },
};

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  position: relative;
`;

const ModalTitle = styled.h2`
  font-weight: 600;
  font-size: 20px;
  line-height: 24px;
  text-align: center;
  flex: 1;
`;

const ModalCloseButton = styled.button`
  position: absolute;
  right: 0px;
  display: flex;
`;

const ModalFilters = styled.ul`
  display: flex;
  flex-direction: column;
  row-gap: 40px;
`;

const Filter = styled.li`
  display: flex;
  column-gap: 14px;
  align-items: center;
`;

const RadioInput = styled.input.attrs({
  type: "radio",
})`
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;

  width: 20px;
  height: 20px;
  cursor: pointer;

  border: 2px solid var(--focus-color);
  border-radius: 50%;

  &:checked {
    border: 6px solid var(--focus-color);
  }
`;

const RadioLabel = styled.label`
  font-size: 16px;
`;

export default function ModalWindow({
  modalIsOpen,
  closeModal,
  selectedFilter,
  handleRadioChange,
}) {
  return (
    <Modal
      isOpen={modalIsOpen}
      onRequestClose={closeModal}
      style={modalStyles}
      appElement={document.getElementById("root")}
    >
      <ModalHeader>
        <ModalTitle>Сортировка</ModalTitle>
        <ModalCloseButton onClick={closeModal}>
          <CloseIcon />
        </ModalCloseButton>
      </ModalHeader>
      <ModalFilters>
        <Filter>
          <RadioInput
            checked={selectedFilter === "alphabet"}
            value="alphabet"
            onChange={handleRadioChange}
          ></RadioInput>
          <RadioLabel>По алфавиту</RadioLabel>
        </Filter>
        <Filter>
          <RadioInput
            checked={selectedFilter === "birthday"}
            value="birthday"
            onChange={handleRadioChange}
          ></RadioInput>
          <RadioLabel>По дню рождения</RadioLabel>
        </Filter>
      </ModalFilters>
    </Modal>
  );
}
