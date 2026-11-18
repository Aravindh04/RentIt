import { LightningElement } from 'lwc';
import BasePath from '@salesforce/community/basePath';

export default class RentitFooter extends LightningElement {
    get myTenancyUrl()      { return `${BasePath}/my-tenancy`; }
    get invoicesUrl()       { return `${BasePath}/invoices`; }
    get paymentsUrl()    { return `${BasePath}/payments`; }
    get noticesUrl() { return `${BasePath}/notices`; }
    get supportUrl()        { return `${BasePath}/support`; }
}
