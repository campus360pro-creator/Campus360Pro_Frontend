import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Paper,
} from "@mui/material";
import { X } from "lucide-react";
import Draggable from "react-draggable";
import "./styles.scss";

function PaperComponent(props) {
  const nodeRef = React.useRef(null);

  return (
    <Draggable
      nodeRef={nodeRef}
      handle="#draggable-dialog-title"
      cancel={'[class*="MuiDialogContent-root"]'}
    >
      <Paper ref={nodeRef} {...props} />
    </Draggable>
  );
}

const DraggablePopup = ({
  open,
  onClose,
  title,
  children,
  actions,
  width = "500px",
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperComponent={PaperComponent}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: "12px",
          width: width,
        },
      }}
    >
      {/* HEADER */}
      <DialogTitle
        id="draggable-dialog-title"
        className="draggable-popup__title"
      >
        <span>{title}</span>

        <IconButton onClick={onClose}>
          <X size={18} />
        </IconButton>
      </DialogTitle>

      {/* CONTENT */}
      <DialogContent className="draggable-popup__content">
        {children}
      </DialogContent>

      {/* ACTIONS */}
      {actions && (
        <DialogActions className="draggable-popup__actions">
          {actions}
        </DialogActions>
      )}
    </Dialog>
  );
};

export default DraggablePopup;