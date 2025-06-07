import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Divider, Slider } from '@mui/material';

interface DialogProps {
  openConfig: boolean,
  step: number,
  handleSliderChange: any,
  accionCancelar: () => void,
  accionCorrecta: () => void
}
export default function DialogConfig({
  openConfig,
  step,
  handleSliderChange,
  accionCancelar,
  accionCorrecta
}: DialogProps) {

  return (
    <Dialog
        open={openConfig}
        onClose={accionCancelar}
        PaperProps={{
          component: 'form',
          onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            const formJson = Object.fromEntries((formData as any).entries());
            const email = formJson.email;
            console.log(email);
            accionCancelar();
          },
           style: {
            position: "absolute",
            bottom: "20px", // Distancia desde abajo
            right: "20px",  // Distancia desde la derecha
            margin: 0,      // Elimina márgenes automáticos
          },
        }}
      >
        <DialogTitle>Configuración</DialogTitle>
        <DialogContent>
          <Divider/>
          <DialogContentText>
            Configurar la cantidad de versiculos que se veran en la pagina:
          </DialogContentText>
          <Slider
            sx={{mt: 1, color: '#D4AF37'}}
            aria-label="Versos"
            defaultValue={step}
            value={typeof step === 'number' ? step : 0}
            onChange={handleSliderChange}
            valueLabelDisplay="auto"
            shiftStep={30}
            step={1}
            marks
            min={1}
            max={5}
          />
          <Divider/>
          <DialogContentText>
            Otras configuraciones:
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={accionCancelar}>Guardar</Button>
        </DialogActions>
      </Dialog>
  );
}