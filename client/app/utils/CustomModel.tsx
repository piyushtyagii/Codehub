import { Modal, Box } from '@mui/material';
import React, { FC } from 'react'

type Props = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeItem: any;
  component: any;
  setRoute?: React.Dispatch<React.SetStateAction<string>>
  refetch?:any;
}

const CustomModel: FC<Props> = ({ open, setOpen, setRoute, component: Component,refetch }) => {
  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      aria-labelledby="modal-modal-description"
    >
      <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] bg-white dark:bg-slate-900 rounded-[8px] shadow p-4 outline-none">
        <Component setOpen={setOpen} setRoute={setRoute} refetch={refetch} />
      </Box>

    </Modal>
  )
}

export default CustomModel