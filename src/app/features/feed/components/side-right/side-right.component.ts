import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/auth/services/posts.service';
import { Suggestions } from '../../../../core/models/suggestions.interface';

@Component({
  selector: 'app-side-right',
  imports: [],
  templateUrl: './side-right.component.html',
  styleUrl: './side-right.component.css',
})
export class SideRightComponent implements OnInit{

  private readonly postsService=inject(PostsService)
  limit:number=5
  suggestionList:Suggestions[]=[]

  ngOnInit(): void {
    this.getFollowSuggestions()
  }

   getFollowSuggestions():void{
    this.postsService.GetFollowSuggestions(this.limit).subscribe({
      next:(res)=>{
        console.log(res.data.suggestions);
        this.suggestionList=res.data.suggestions
      }
    })
   }

}
