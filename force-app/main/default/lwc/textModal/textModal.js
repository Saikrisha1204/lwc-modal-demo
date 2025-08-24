import { LightningElement, api } from 'lwc';

export default class TextModal extends LightningElement {
    @api heading = 'Update';
    @api defaultValue = '';
    value = '';

    connectedCallback() {
        this.value = this.defaultValue;
    }

    handleChange(event) {
        this.value = event.target.value;
    }

    handleCancel() {
        this.dispatchEvent(new CustomEvent('cancel'));
    }

    handleSave() {
        this.dispatchEvent(new CustomEvent('save', { detail: { value: this.value } }));
    }
}
