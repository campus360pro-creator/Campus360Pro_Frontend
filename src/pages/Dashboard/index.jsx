import React from 'react';
import { Users, Receipt, TrendingUp, UserPlus, DollarSign, Calendar, FileText, Activity, UserCheck } from 'lucide-react';
import StatsGrid from "../../components/DashboardComponents/StatsGrid/index"
import "./style.scss"
import FinancialOverview from '../../components/DashboardComponents/FinancialOverview';
import RecentActivitiesList from '../../components/DashboardComponents/RecentActivities';
import UpcomingEventsList from '../../components/DashboardComponents/UpcomingEvents';
import AttendenceAndStatsOverview from '../../components/DashboardComponents/Overview&StatsCard';
import dashboardData from '../../data/dashboardData.json';
import usePageTitle from '../../hooks/usePageTitle';

// Icon mapping
const iconMap = {
  Users,
  Receipt,
  TrendingUp,
  UserPlus,
  DollarSign,
  Activity,
  UserCheck
};

const Dashboard = () => {
  usePageTitle("Dashboard")
  // Map icon names to icon components
  const stats = dashboardData.stats.map(stat => ({
    ...stat,
    icon: iconMap[stat.icon]
  }));

  const activities = dashboardData.activities.map(activity => ({
    ...activity,
    icon: iconMap[activity.icon]
  }));

  const recentCollections = dashboardData.recentCollections;
  const upcomingEvents = dashboardData.upcomingEvents;
  const attendanceData = dashboardData.attendanceData;
  const quickStats = dashboardData.quickStats;

  return (
    <>
      <div className="dashboard">
        <div className="dashboard__header">
          <div className="dashboard__header-content">
            <h1 className="dashboard__title">Dashboard</h1>
            <div className="dashboard__subtitle">Welcome back! Here's what's happening at your school today.</div>
          </div>
          <div className="dashboard__actions">
            <button className="dashboard__btn dashboard__btn--primary">
              <span className="dashboard__btn-icon">+</span>
              Add Student
            </button>
            <button className="dashboard__btn dashboard__btn--secondary">
              <DollarSign size={16} />
              Record Payment
            </button>
            <button className="dashboard__btn dashboard__btn--secondary">
              <FileText size={16} />
              Generate Report
            </button>
            <button className="dashboard__btn dashboard__btn--secondary">
              <Calendar size={16} />
              Schedule Event
            </button>
          </div>
        </div>

        <StatsGrid data={stats}/>

        {/* <div className="dashboard__stats">
          {stats.map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="stat-card">
                <div className="stat-card__header">
                  <span className="stat-card__label">{stat.title}</span>
                  <Icon className="stat-card__icon" size={20} />
                </div>
                <div className="stat-card__value">{stat.value}</div>
                <div className={`stat-card__change ${stat.isPositive ? 'stat-card__change--positive' : ''}`}>
                  <span className="stat-card__arrow">↗</span>
                  {stat.change}
                </div>
              </div>
            );
          })}
        </div> */}

        <div className="dashboard__content">
          {/* <div className="financial">
            <h2 className="financial__title">Financial Overview</h2>
            
            <div className="financial__stats">
              <div className="financial__stat">
                <div className="financial__percentage financial__percentage--collected">78%</div>
                <div className="financial__label">Fees Collected</div>
              </div>
              <div className="financial__stat">
                <div className="financial__percentage financial__percentage--pending">15%</div>
                <div className="financial__label">Pending</div>
              </div>
              <div className="financial__stat">
                <div className="financial__percentage financial__percentage--overdue">7%</div>
                <div className="financial__label">Overdue</div>
              </div>
            </div>

            <div className="financial__collections">
              <h3 className="financial__subtitle">Recent Collections</h3>
              <div className="collections">
                {recentCollections.map((collection, index) => (
                  <div key={index} className="collections__item">
                    <span className="collections__day">{collection.day}</span>
                    <span className="collections__amount">{collection.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div> */}
          <FinancialOverview data={recentCollections}/>
          <RecentActivitiesList data={activities}/>
          {/* <div className="activities">
            <div className="activities__header">
              <h2 className="activities__title">Recent Activities</h2>
              <span className="activities__badge">Live</span>
            </div>
            
            <div className="activities__list">
              {activities.map(activity => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="activity">
                    <div className={`activity__icon activity__icon--${activity.type}`}>
                      <Icon size={16} />
                    </div>
                    <div className="activity__content">
                      <div className="activity__header">
                        <div className="activity__info">
                          <div className="activity__title">{activity.title}</div>
                          <div className="activity__subtitle">{activity.subtitle}</div>
                        </div>
                        <div className="activity__meta">
                          {activity.amount && (
                            <span className="activity__amount">{activity.amount}</span>
                          )}
                          <span className="activity__time">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div> */}

        </div>

        <div className="dashboard__bottom">
          {/* <div className="events">
            <h2 className="events__title">Upcoming Events</h2>
            <div className="events__list">
              {upcomingEvents.map(event => (
                <div key={event.id} className="event">
                  <div className="event__info">
                    <div className="event__name">{event.name}</div>
                    <div className="event__details">{event.date} • {event.location}</div>
                  </div>
                  <span className={`event__badge event__badge--${event.badgeType}`}>
                    {event.badge}
                  </span>
                </div>
              ))}
            </div>
          </div> */}
          <UpcomingEventsList data={upcomingEvents}/>

           <div className="overview">
            <AttendenceAndStatsOverview title="Attendance Overview" data={attendanceData} />
            <AttendenceAndStatsOverview title="Quick Stats" data={quickStats}/>

            {/* <div className="overview__card">
              <h2 className="overview__title">Attendance Overview</h2>
              {attendanceData.map((item, index) => (
                <div key={index} className="overview__item">
                  <span className="overview__label">{item.label}</span>
                  <span className="overview__value">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="overview__card">
              <h2 className="overview__title">Quick Stats</h2>
              {quickStats.map((item, index) => (
                <div key={index} className="overview__item">
                  <span className="overview__label">{item.label}</span>
                  <span className="overview__value">{item.value}</span>
                </div>
              ))}
            </div> */}

          </div>

          {/* <div className="overview">
            <h2 className="overview__title">Attendance Overview</h2>
            
            <div className="overview__section">
              <h3 className="overview__subtitle">Today's Attendance</h3>
              <div className="overview__stats">
                {attendanceData.map((item, index) => (
                  <div key={index} className="overview__item">
                    <span className="overview__label">{item.label}</span>
                    <span className="overview__value">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="overview__section">
              <h3 className="overview__subtitle">Quick Stats</h3>
              <div className="overview__stats">
                {quickStats.map((item, index) => (
                  <div key={index} className="overview__item">
                    <span className="overview__label">{item.label}</span>
                    <span className="overview__value">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default Dashboard;