class ApplicationController < ActionController::Base
  include InertiaRails::Controller

  # Protects from users on browsers that would silently fail on the encryption step
  allow_browser versions: :modern

  helper_method :current_user, :logged_in?

  private

  # Memoized to avoid repeated DB lookups within a single request
  def current_user
    @current_user ||= User.find_by(id: session[:user_id]) if session[:user_id]
  end

  def logged_in?
    current_user.present?
  end

  # Used as a before_action guard on protected controllers
  def require_login
    redirect_to login_path unless logged_in?
  end
end
