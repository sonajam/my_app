# Handles user login and logout
class SessionsController < ApplicationController
  # Renders login page
  def new
    render inertia: "Auth/Login"
  end

  def create
    user = User.find_by(email: params[:email].to_s.downcase)
    if user&.authenticate(params[:password])
      # Store user ID in session to presist login across requests
      session[:user_id] = user.id
      redirect_to dashboard_path
    else
      # Intentionally vague error to prevent user enumeration attacks
      render inertia: "Auth/Login", props: { error: "Invalid email or password" }
    end
  end

  def destroy
    # Clear session to log out
    session.delete(:user_id)
    redirect_to login_path
  end
end
