import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";

@Component({
    selector: 'app-alert',
    templateUrl: './alert.component.html',
    styleUrls: ['./alert.component.css']
})
export class AlertComponent implements OnInit {
    
    constructor(
    ) {}

    @Input() text = '';
    @Input() isError = true;
    @Input() show = false;
    @Output() showChange = new EventEmitter<boolean>();
    @Output() closed = new EventEmitter<void>();
    
    ngOnInit(): void {
       
    }

    close(){
        this.show = false;
        this.showChange.emit(false);
        this.closed.emit();
    }



}