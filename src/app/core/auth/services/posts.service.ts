import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  
  private readonly httpClient=inject(HttpClient)



  getAllPosts():Observable<any>{
    return this.httpClient.get(environment.baseUrl+`/posts`)
  }

  createPosts(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl+`/posts`,data)
  }

  getSinglePosts(postId:string):Observable<any>{
    return this.httpClient.get(environment.baseUrl+`/posts/${postId}`)
  }

  deletePost(postId:string):Observable<any>{
    return this.httpClient.delete(environment.baseUrl+`/posts/${postId}`)
  }

  updatePost(postId:string,data:object):Observable<any>{
    return this.httpClient.put(environment.baseUrl+`/posts/${postId}`,data)
  }

  getUserPost(userId:string):Observable<any>{
    return this.httpClient.get(environment.baseUrl+`/users/${userId}/posts`)
  }

  GetFollowSuggestions(limit:number):Observable<any>{
    return this.httpClient.get(environment.baseUrl+`/users/suggestions?limit=${limit}`)
  }

}
