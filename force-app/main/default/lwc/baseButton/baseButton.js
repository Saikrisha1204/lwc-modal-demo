import { LightningElement, api } from 'lwc';

export default class BaseButton extends LightningElement {
    @api recordId; 
    buttonLabel = 'Please Click';
    isOpen = false;

    handleOpen() {
        this.isOpen = true;
    }

    handleCancel() {
        this.isOpen = false;
    }

    handleSave(event) {
        const { value } = event.detail;
        if (value && value.trim().length > 0) {
            this.buttonLabel = value.trim();
        }
        this.isOpen = false;
    }
}
